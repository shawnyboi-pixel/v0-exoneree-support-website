import { del } from '@vercel/blob'
import { verifyPassword } from '@better-auth/utils/password'
import bcrypt from 'bcryptjs'
import { headers } from 'next/headers'
import { auth } from '@/lib/auth'
import { pool } from '@/lib/db'

export async function DELETE(request: Request) {
  let password: unknown
  try {
    const body = await request.json()
    password = body?.password
  } catch {
    return Response.json({ error: 'Invalid request' }, { status: 400 })
  }

  if (typeof password !== 'string' || password.length === 0 || password.length > 256) {
    return Response.json({ error: 'Please enter your password to confirm.' }, { status: 400 })
  }

  const session = await auth.api.getSession({ headers: await headers() })
  if (!session?.user) {
    return Response.json({ error: 'Not authenticated' }, { status: 401 })
  }
  const userId = session.user.id

  const credential = await pool.query<{ password: string | null }>(
    `SELECT password FROM "account" WHERE "userId" = $1 AND "providerId" = 'credential' LIMIT 1`,
    [userId]
  )
  const hash = credential.rows[0]?.password
  if (!hash) {
    return Response.json(
      { error: 'This account has no password. Email info@ideproject.org to delete it.' },
      { status: 400 }
    )
  }

  const passwordMatches = hash.startsWith('$2')
    ? await bcrypt.compare(password, hash)
    : await verifyPassword(hash, password)
  if (!passwordMatches) {
    return Response.json({ error: 'Incorrect password.' }, { status: 403 })
  }

  const avatar = await pool.query<{ image: string | null }>(
    `SELECT image FROM "user" WHERE id = $1`,
    [userId]
  )
  const avatarUrl = avatar.rows[0]?.image ?? null

  const client = await pool.connect()
  try {
    await client.query('BEGIN')
    await client.query(
      `DELETE FROM guide_answer
       WHERE "userId" = $1
          OR "questionId" IN (SELECT id FROM guide_question WHERE "userId" = $1)`,
      [userId]
    )
    await client.query(`DELETE FROM guide_question WHERE "userId" = $1`, [userId])
    await client.query(`DELETE FROM article_comment WHERE "userId" = $1`, [userId])
    await client.query(`DELETE FROM user_profile WHERE "userId" = $1`, [userId])
    // These tables are defined in the schema but may not exist in every environment.
    for (const table of ['saved_items', 'user_activity']) {
      const exists = await client.query(`SELECT to_regclass($1) AS name`, [`public.${table}`])
      if (exists.rows[0]?.name) {
        await client.query(`DELETE FROM ${table} WHERE "userId" = $1`, [userId])
      }
    }
    // Cascades to sessions, accounts, conversation participation, and sent messages.
    await client.query(`DELETE FROM "user" WHERE id = $1`, [userId])
    await client.query(
      `DELETE FROM conversation c
       WHERE NOT EXISTS (
         SELECT 1 FROM conversation_participant p WHERE p."conversationId" = c.id
       )`
    )
    await client.query('COMMIT')
  } catch (error) {
    await client.query('ROLLBACK').catch(() => {})
    console.error('[v0] Account deletion failed:', error)
    return Response.json(
      { error: 'We could not delete your account. Please try again or email info@ideproject.org.' },
      { status: 500 }
    )
  } finally {
    client.release()
  }

  if (avatarUrl && avatarUrl.includes('blob.vercel-storage.com')) {
    del(avatarUrl).catch((error) => {
      console.error('[v0] Failed to delete avatar blob after account deletion:', error)
    })
  }

  return Response.json({ success: true })
}
