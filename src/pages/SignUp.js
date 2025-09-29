// This is a component for a modern JavaScript framework like Next.js or React.
// It contains the structure and styling for our sign-up page.

export default function SignUpPage() {
  return (
    <div style={styles.pageContainer}>
      <div style={styles.formContainer}>
        <h1 style={styles.headline}>Start Your Journey Here</h1>
        <p style={styles.subHeadline}>Create your free account to save courses and track your applications.</p>
        
        <form>
          <div style={styles.inputGroup}>
            <label style={styles.label} htmlFor="firstName">First Name (Optional)</label>
            <input style={styles.input} type="text" id="firstName" name="firstName" />
          </div>
          
          <div style={styles.inputGroup}>
            <label style-={styles.label} htmlFor="email">Email Address</label>
            <input style={styles.input} type="email" id="email" name="email" required />
          </div>

          <div style={styles.inputGroup}>
            <label style={styles.label} htmlFor="password">Password</label>
            <input style={styles.input} type="password" id="password" name="password" required />
          </div>

          <button style={styles.button} type="submit">Create My Account</button>
        </form>
      </div>
    </div>
  );
}

// --- STYLES ---
// These styles are based on your Vangirite CI Manual.

const styles = {
  pageContainer: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: '80vh',
    backgroundColor: '#F4F4F4', // Light Grey Background
  },
  formContainer: {
    width: '100%',
    maxWidth: '450px',
    padding: '40px',
    backgroundColor: '#FFFFFF', // White form background
    borderRadius: '8px',
    boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
    textAlign: 'center',
  },
  headline: {
    fontFamily: "'Merriweather', serif",
    color: '#0A2342', // Deep Navy Blue
    fontSize: '2rem',
    margin: '0 0 10px 0',
  },
  subHeadline: {
    fontFamily: "'Lato', sans-serif",
    color: '#333333', // Charcoal Grey
    fontSize: '1rem',
    marginBottom: '30px',
  },
  inputGroup: {
    textAlign: 'left',
    marginBottom: '20px',
  },
  label: {
    fontFamily: "'Lato', sans-serif",
    display: 'block',
    marginBottom: '5px',
    fontWeight: 'bold',
    color: '#333333',
  },
  input: {
    width: '100%',
    padding: '12px',
    border: '1px solid #ccc',
    borderRadius: '4px',
    fontSize: '1rem',
    boxSizing: 'border-box',
  },
  button: {
    width: '100%',
    padding: '15px',
    border: 'none',
    borderRadius: '5px',
    backgroundColor: '#D9A441', // Sophisticated Gold
    color: '#FFFFFF', // White text
    fontFamily: "'Lato', sans-serif",
    fontSize: '1.1rem',
    fontWeight: 'bold',
    cursor: 'pointer',
    marginTop: '10px',
  },
};
