interface Props {
  message?: string;
}

const ErrorState = ({ message = 'Something went wrong' }: Props) => (
  <div className="alert alert-danger text-center">
    {message}
  </div>
);

export default ErrorState;
