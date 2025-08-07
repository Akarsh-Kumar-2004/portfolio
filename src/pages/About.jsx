import '../styles/About.css';

export default function About() {
  return (
    <section className="about-section">
      {/* Center Column (Sticky) */}
      <div className="column sticky center">
        <div className="floating-box">
          <h2>About Me</h2>
          <p>
            I'm <strong>Akarsh</strong>, a passionate developer and machine learning engineer who specializes in{' '}
            <strong>deep learning</strong>, <strong>data science</strong>, and <strong>full-stack development</strong>.
            From building spatio-temporal models for traffic forecasting to developing sentiment analysis systems,
            I transform complex data into actionable insights and user-friendly applications.
          </p>
        </div>

        <div className="floating-box">
          <h2>Philosophy</h2>
          <p>
            I believe in creating intelligent systems that not only solve complex problems but also provide
            intuitive user experiences. Every line of code should serve a purpose and every model should
            make a meaningful impact.
          </p>
        </div>

        <div className="floating-box">
          <h2>Stack</h2>
          <p>
            Python, C++, JavaScript, React, Laravel, RNN, CNN, GRU, LSTM, DSTAGNN, 
            TensorFlow, PyTorch, Flask, Streamlit, Git, VS Code.
          </p>
        </div>
      </div>
    </section>
  );
}
