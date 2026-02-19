'use client';

import PageContainer from '@/components/layout/page-container';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle
} from '@/components/ui/card';
import { BadgeCheck, Lock } from 'lucide-react';
import { Alert, AlertDescription } from '@/components/ui/alert';

export default function ExclusivePage() {
  return (
    <PageContainer>
      <div className='flex h-full items-center justify-center'>
        <Alert>
          <Lock className='h-5 w-5 text-yellow-600' />
          <AlertDescription>
            <div className='mb-1 text-lg font-semibold'>Premium Feature</div>
            <div className='text-muted-foreground'>
              This page is only available to premium users.
              <br />
              Upgrade your subscription in&nbsp;
              <a className='underline' href='/dashboard/billing'>
                Billing &amp; Plans
              </a>
              .
            </div>
          </AlertDescription>
        </Alert>
      </div>
    </PageContainer>
  );
}
