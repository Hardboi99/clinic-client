export default function Home() {
  return (
    <>
      <nav className="navbar">
        <div className="nav-container">
          <div className="logo">
            <i className="fas fa-hand-holding-medical"></i>
            <span data-i18n="app-name">MedCalc Pro</span>
          </div>
          <div className="nav-actions">
            <select id="language-select">
              <option value="en">English</option>
              <option value="hi">हिंदी (Hindi)</option>
              <option value="mr">मराठी (Marathi)</option>
            </select>
            <button id="theme-btn" className="theme-btn">
              <i className="fas fa-moon"></i>
            </button>
          </div>
        </div>
      </nav>

      <div className="container">
        <header className="hero-section">
          <h1 data-i18n="hero-title">Medical Schedule Generator</h1>
          <p data-i18n="hero-subtitle">Generate professional medicine schedules in seconds.</p>
        </header>

        <main className="main-content">
          <section className="card animate-up" id="step-1">
            <div className="card-header">
              <div className="step-badge">1</div>
              <h2 data-i18n="patient-info">Patient Information</h2>
            </div>
            <div className="card-body">
              <div className="form-row">
                <div className="form-group">
                  <label data-i18n="patient-name">Patient Name</label>
                  <input type="text" id="patient-name" placeholder="John Doe" />
                </div>
                <div className="form-group">
                  <label data-i18n="clinic-name">Clinic/Doctor Name</label>
                  <input type="text" id="clinic-name" placeholder="Dr. Shetty's Clinic" />
                </div>
              </div>
            </div>
          </section>

          <section className="card animate-up delay-1" id="step-2">
            <div className="card-header">
              <div className="step-badge">2</div>
              <h2 data-i18n="schedule-config">Schedule Configuration</h2>
            </div>
            <div className="card-body">
              <div className="form-row">
                <div className="form-group">
                  <label data-i18n="start-date">Start Date</label>
                  <input type="date" id="start-date" required />
                </div>
              </div>
              
              <div className="form-group">
                <label data-i18n="select-days">Select Treatment Days</label>
                <div className="checkbox-grid" id="checkbox-group">
                </div>
              </div>

              <div className="special-options">
                <label className="toggle-switch">
                  <input type="checkbox" id="mor-eve-checkbox" />
                  <span className="slider"></span>
                  <span className="label-text" data-i18n="include-mor-eve">Include Mor-Eve (14 days cycle)</span>
                </label>
              </div>
            </div>
          </section>

          <section className="card animate-up delay-2" id="step-3">
            <div className="card-header">
              <div className="step-badge">3</div>
              <h2 data-i18n="medicine-details">Medicine Details</h2>
            </div>
            <div className="card-body">
              <div className="pill-grid">
                <div className="pill-item">
                  <label data-i18n="cold-fever">Cold/Fever</label>
                  <div className="counter">
                    <select id="cold-fever">
                      <option value="0">0</option>
                      <option value="1">1</option>
                      <option value="2">2</option>
                      <option value="3">3</option>
                      <option value="4">4</option>
                    </select>
                  </div>
                </div>
                <div className="pill-item">
                  <label data-i18n="gases">Gases</label>
                  <div className="counter">
                    <select id="gases">
                      <option value="0">0</option>
                      <option value="1">1</option>
                      <option value="2">2</option>
                      <option value="3">3</option>
                      <option value="4">4</option>
                    </select>
                  </div>
                </div>
                <div className="pill-item">
                  <label data-i18n="acidity">Acidity</label>
                  <div className="counter">
                    <select id="acidity">
                      <option value="0">0</option>
                      <option value="1">1</option>
                      <option value="2">2</option>
                      <option value="3">3</option>
                      <option value="4">4</option>
                    </select>
                  </div>
                </div>
                <div className="pill-item">
                  <label data-i18n="cough">Cough</label>
                  <div className="counter">
                    <select id="cough">
                      <option value="0">0</option>
                      <option value="1">1</option>
                      <option value="2">2</option>
                      <option value="3">3</option>
                      <option value="4">4</option>
                    </select>
                  </div>
                </div>
                <div className="pill-item custom-pill">
                  <label>
                    <span id="userTextLabel" contentEditable={true} suppressContentEditableWarning data-i18n="custom-type">Custom Type</span>
                    <input type="hidden" id="userTextValue" defaultValue="Custom Type" />
                  </label>
                  <div className="counter">
                    <select id="userText">
                      <option value="0">0</option>
                      <option value="1">1</option>
                      <option value="2">2</option>
                      <option value="3">3</option>
                      <option value="4">4</option>
                    </select>
                  </div>
                </div>
              </div>

              <div className="actions">
                <button className="btn btn-primary btn-lg" id="calc-btn">
                  <i className="fas fa-calculator"></i> <span data-i18n="calculate">Generate Schedule</span>
                </button>
                <button className="btn btn-secondary" id="reset-btn">
                  <i className="fas fa-undo"></i> <span data-i18n="reset">Reset</span>
                </button>
              </div>
              <div id="error-message" className="error-msg"></div>
            </div>
          </section>

          <section className="result-section" id="result-area">
            <div className="result-card card">
              <div className="card-header result-header">
                <h2 data-i18n="calculated-schedule">Calculated Schedule</h2>
                <div className="result-actions">
                  <button className="btn btn-success" id="print-btn">
                    <i className="fas fa-print"></i> <span data-i18n="print-report">Print Report</span>
                  </button>
                </div>
              </div>
              <div className="prescription-header" id="print-header">
                <div className="clinic-info">
                  <h3 id="display-clinic-name"></h3>
                </div>
                <div className="patient-info-display">
                  <p><strong data-i18n="patient-name">Patient Name</strong>: <span id="display-patient-name"></span></p>
                  <p><strong data-i18n="date">Date</strong>: <span id="display-date"></span></p>
                </div>
              </div>
              <div className="table-container">
                <table id="result-table">
                  <tbody>
                  </tbody>
                </table>
              </div>
              <div className="prescription-footer" id="print-footer">
              </div>
            </div>
          </section>
        </main>
      </div>

      <footer className="footer">
        <div className="footer-container">
          <p>&copy; 2025 MedCalc Pro. <span data-i18n="all-rights">All rights reserved.</span></p>
          <div className="footer-links">
            <a href="https://wa.me/917208202849" target="_blank"><i className="fa-brands fa-whatsapp"></i></a>
            <a href="#"><i className="fa-brands fa-github"></i></a>
            <a href="https://www.linkedin.com/in/naman-shetty-4b66a91b9"><i className="fab fa-linkedin"></i></a>
          </div>
        </div>
      </footer>
    </>
  );
}
