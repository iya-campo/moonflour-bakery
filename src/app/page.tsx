import { Stack } from '@mui/material';

export default function Home() {
  return (
    <div>
      <main>
        <Stack display='flex' gap={2} mb={6}>
          <Stack direction='row' alignItems='center' gap={1}>
            Page goes here.
          </Stack>
        </Stack>
      </main>
    </div>
  );
}
