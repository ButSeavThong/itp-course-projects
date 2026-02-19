import { Card } from '@/components/ui/card';

export default function ProfileViewPage() {
  return (
    <div className='flex w-full flex-col p-4'>
      <Card className='p-6'>
        <h1 className='text-2xl font-bold'>Profile</h1>
        <p className='text-muted-foreground mt-2'>
          Add your profile component here
        </p>
      </Card>
    </div>
  );
}
