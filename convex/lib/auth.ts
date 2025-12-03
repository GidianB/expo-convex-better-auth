import { withoutSystemFields } from 'convex-helpers';
import { QueryCtx } from '../_generated/server';
import { authComponent } from '../auth';

export const safeGetUser = async (ctx: QueryCtx) => {
  const authUser = await authComponent.safeGetAuthUser(ctx);
  console.log('authUser', authUser);
  if (!authUser) {
    return;
  }
  const user = await ctx.db
    .query('users')
    .withIndex('authId', (q) => q.eq('authId', authUser._id))
    .first();
  if (!user) {
    return;
  }
  return { ...user, ...withoutSystemFields(authUser) };
};

export const getUser = async (ctx: QueryCtx) => {
  const user = await safeGetUser(ctx);
  if (!user) {
    throw new Error('User not found');
  }
  return user;
};
