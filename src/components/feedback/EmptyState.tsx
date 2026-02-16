interface Props {
  message?: string;
}

const EmptyState = ({ message = 'No data available' }: Props) => (
  <div className="alert alert-secondary text-center">
    {message}
  </div>
);

export default EmptyState;
