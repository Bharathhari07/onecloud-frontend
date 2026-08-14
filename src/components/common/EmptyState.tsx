type EmptyStateProps = {
  message: string;
};

export default function EmptyState({ message }: EmptyStateProps) {
  return (
    <p className="text-atlas-grey-text text-sm text-center py-8">{message}</p>
  );
}