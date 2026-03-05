import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Moonflour Bakery',
  description: 'A cozy web-based mini game where you run your very own warm and charming bakery.',
};

export default function Head() {
  return (
    <>
      <meta charSet='UTF-8' />
      <meta name='viewport' content='width=device-width, initial-scale=1.0' />
      <title>{metadata.title?.toString()}</title>
      <meta name='description' content={metadata.description?.toString()} />
    </>
  );
}
