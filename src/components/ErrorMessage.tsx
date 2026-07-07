type ErrorMessageProps = {
  message?: string;
};

export default function ErrorMessage({ message = "Error occurred" }: ErrorMessageProps) {
  return <p className="error-message">{message}</p>;
}
