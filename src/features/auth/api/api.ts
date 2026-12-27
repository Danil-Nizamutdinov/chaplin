import { ROUTE_PATH } from '@/app-layer/config/routes';
import { Role } from '@/entities/user';
import type { TLogin, TRegistration } from '../model/schema';

export async function submitAuth(data: TLogin | TRegistration) {
  const path = 'consent' in data ? ROUTE_PATH.signUp : ROUTE_PATH.signIn;
  const response = await fetch(path, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });

  if (response.status === 204) return;
  if (response.status === 429) return 'limit';
  if (response.status === 422 && 'consent' in data) return 'duplicate';
  if (response.status === 401 && 'role' in data) {
    return data.role === Role.client ? 'credentials' : 'staff';
  }

  return 'request';
}
