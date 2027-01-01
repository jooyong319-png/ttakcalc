import { policyResponse } from '../policy';

export const dynamic = 'force-static';

export function GET() {
  return policyResponse('en');
}
