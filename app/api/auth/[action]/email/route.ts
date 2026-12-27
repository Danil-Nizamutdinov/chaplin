import type { NextRequest } from 'next/server';
import * as v from 'valibot';
import { ROUTE_PATH } from '@/app-layer/config/routes';
import { loginSchema, registrationSchema } from '@/features/auth/server';
import { auth } from '@/shared/lib/auth';

export async function POST(request: NextRequest) {
  const path = request.nextUrl.pathname;
  if (path !== ROUTE_PATH.signIn && path !== ROUTE_PATH.signUp) {
    return new Response(null, { status: 404 });
  }

  if (request.headers.get('content-type')?.split(';')[0] !== 'application/json') {
    return new Response(null, { status: 415 });
  }

  const body = await request.json().catch(() => null);
  const schema = path === ROUTE_PATH.signUp ? registrationSchema : loginSchema;
  const result = v.safeParse(schema, body);
  if (!result.success) return new Response(null, { status: 400 });

  const data = result.output;
  const headers = new Headers(request.headers);
  headers.delete('content-length');
  headers.delete('x-login-role');
  if ('role' in data) headers.set('x-login-role', data.role);

  const response = await auth.handler(new Request(new URL(path.slice(0, -1), request.url), {
    method: 'POST',
    headers,
    body: JSON.stringify({
      email: data.email,
      password: data.password,
      ...('name' in data && { name: data.name, phone: data.phone }),
    }),
  }));

  if (!response.ok) return new Response(null, { status: response.status });

  const cookies = new Headers();
  for (const cookie of response.headers.getSetCookie()) cookies.append('set-cookie', cookie);
  return new Response(null, { status: 204, headers: cookies });
}
