import { Elysia, t } from 'elysia';

type DemoUser = {
    id: string;
    role: 'buyer' | 'admin';
};

type DemoProduct = {
    id: string;
    code: string;
    name: string;
    isActive: boolean;
};

// Local teaching fixture sessions only (predictable demo values, never for production)
const demoSessions = new Map<string, DemoUser>([
    ['week7-test-buyer', { id: 'buyer-01', role: 'buyer' }],
    ['week7-test-admin', { id: 'admin-01', role: 'admin' }]
]);

const demoProducts: DemoProduct[] = [
    { id: 'p001', code: 'GP-001', name: 'Wireless Gamepad', isActive: true },
    { id: 'p002', code: 'KB-001', name: 'Mechanical Keyboard', isActive: true },
    { id: 'p003', code: 'MS-001', name: 'Wireless Gaming Mouse', isActive: true }
];

const DemoProductSchema = t.Object({
    id: t.String(),
    code: t.String(),
    name: t.String(),
    isActive: t.Boolean()
});

const UnauthenticatedErrorSchema = t.Object({
    error: t.Object({
        code: t.Literal('UNAUTHENTICATED')
    })
});

const ForbiddenErrorSchema = t.Object({
    error: t.Object({
        code: t.Literal('FORBIDDEN')
    })
});

export const authDemoRoutes = new Elysia({ name: 'week7-auth-demo' })
    .derive(({ cookie: { demo_session } }) => {
        const sessionId = demo_session?.value;
        const currentUser =
            typeof sessionId === 'string'
                ? demoSessions.get(sessionId) ?? null
                : null;

        return { currentUser };
    })
    .get(
        '/api/v1/week7/demo/products',
        ({ currentUser, status }) => {
            if (!currentUser) {
                return status(401, { error: { code: 'UNAUTHENTICATED' as const } });
            }

            return { data: demoProducts };
        },
        {
            response: {
                200: t.Object({ data: t.Array(DemoProductSchema) }),
                401: UnauthenticatedErrorSchema
            }
        }
    )
    .get(
        '/api/v1/week7/demo/admin/audit',
        ({ currentUser, status }) => {
            if (!currentUser) {
                return status(401, { error: { code: 'UNAUTHENTICATED' as const } });
            }

            if (currentUser.role !== 'admin') {
                return status(403, { error: { code: 'FORBIDDEN' as const } });
            }

            return { data: { allowed: true } };
        },
        {
            response: {
                200: t.Object({ data: t.Object({ allowed: t.Boolean() }) }),
                401: UnauthenticatedErrorSchema,
                403: ForbiddenErrorSchema
            }
        }
    );
