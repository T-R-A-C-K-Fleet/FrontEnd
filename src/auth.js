export const ROLES = {
  ADMIN: 'admin',
  FLEET_MANAGER: 'fleet_manager',
  DRIVER: 'driver',
};

const SESSION_KEY = 'track-fleet-session';

export function normalizeRole(role) {
  if (!role) return '';
  const value = Array.isArray(role) ? role[0] : role;
  return String(value).trim().toLowerCase().replace(/[\s-]+/g, '_');
}

export function getSession() {
  try {
    const session = JSON.parse(sessionStorage.getItem(SESSION_KEY) || 'null');
    const role = normalizeRole(session?.role);
    return role && Object.values(ROLES).includes(role) ? { ...session, role } : null;
  } catch {
    return null;
  }
}

export function setSession(session) {
  sessionStorage.setItem(SESSION_KEY, JSON.stringify({ ...session, role: normalizeRole(session.role) }));
}

export function clearSession() {
  sessionStorage.removeItem(SESSION_KEY);
}

export const PAGE_ROLES = {
  overview: [ROLES.ADMIN, ROLES.FLEET_MANAGER, ROLES.DRIVER],
  metrics: [ROLES.ADMIN, ROLES.FLEET_MANAGER],
  map: [ROLES.ADMIN, ROLES.FLEET_MANAGER, ROLES.DRIVER],
  assign: [ROLES.ADMIN, ROLES.FLEET_MANAGER],
  cargo: [ROLES.ADMIN, ROLES.FLEET_MANAGER, ROLES.DRIVER],
  admin: [ROLES.ADMIN],
};

export function canAccessPage(role, page) {
  return Boolean(PAGE_ROLES[page]?.includes(normalizeRole(role)));
}
