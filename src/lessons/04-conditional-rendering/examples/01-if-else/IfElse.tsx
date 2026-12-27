export default function IfElse() {
  const isLoggedIn: boolean = true;
  if (isLoggedIn) {
    return (
      <p>
        Welcome back{' '}
        <span style={{ color: 'green' }}>Your are successfully Loggedin</span>
      </p>
    );
  } else {
    return <p style={{ color: 'red' }}>Please Login</p>;
  }
}
// if-else: Use when there are multiple conditions or more complex logic.
