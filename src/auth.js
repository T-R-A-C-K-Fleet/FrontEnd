export const ROLES = {
  ADMIN: 'admin',
  FLEET_MANAGER: 'fleet_manager',
  DRIVER: 'driver',
};

export const STATIC_ACCOUNTS = {
  'admin@track.eg.co': {
    password: 'Admin123!',
    role: ROLES.ADMIN,
  },
  'fleet.manager@company.co': {
    password: 'Fleet123!',
    role: ROLES.FLEET_MANAGER,
  },
};

const SESSION_KEY = 'track-fleet-session';

export function normalizeRole(role) {
  if (!role) return '';
  const value = Array.isArray(role) ? role[0] : role;
  return String(value).trim().toLowerCase().replace(/[\s-]+/g, '_');
}

export function roleFromEmail(email) {
  const normalizedEmail = String(email || '').trim().toLowerCase();
  const domain = normalizedEmail.includes('@')
    ? normalizedEmail.slice(normalizedEmail.lastIndexOf('@') + 1)
    : '';

  if (domain === 'track.eg.co') return ROLES.ADMIN;
  if (domain === 'company.co') return ROLES.FLEET_MANAGER;
  return ROLES.DRIVER;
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
