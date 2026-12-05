import { PageHeader } from './PageHeader';

interface InfoPageProps {
  title: string;
  description: string;
  children: React.ReactNode;
}

export function InfoPage({ title, description, children }: InfoPageProps) {
  return (
    <>
      <PageHeader title={title} description={description} />
      <section className="section">
        <div className="container mx-auto px-4 md:px-8">
          <div className="max-w-3xl text-gray-700 space-y-4 [&_h2]:font-display [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:text-primary [&_h2]:mt-10 [&_h2]:mb-3 [&_a]:text-accent [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-2">
            {children}
          </div>
        </div>
      </section>
    </>
  );
}
