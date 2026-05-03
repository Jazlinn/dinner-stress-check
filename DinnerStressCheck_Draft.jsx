import React, { useState } from 'react';

const DinnerStressCheck = () => {
  const [screen, setScreen] = useState('home');
  const [answers, setAnswers] = useState({
    location: null,
    stress: null,
    energy: null,
    time: null,
  });
  const [email, setEmail] = useState('');
  const [emailSubmitted, setEmailSubmitted] = useState(false);

  // Result logic based on answer combinations with correct priority order
  const determineResult = () => {
    const { location, stress, energy, time } = answers;

    // Energy values: 0 = "Almost none", 1 = "A little", 2 = "Enough for something simple", 3 = "I can cook if it's quick"
    // Time values: 0 = "10 minutes", 1 = "20 minutes", 2 = "30 minutes", 3 = "I just need the easiest option"
    // Stress values: 0 = "I don't know what to make", 1 = "I'm too tired to cook", 2 = "The kids might complain", 3 = "I don't want a messy kitchen", 4 = "I still have bedtime after this"

    // 1. Bare Minimum Dinner Night (highest priority)
    // Trigger if: Energy = "Almost none" OR Time = "I just need the easiest option" OR (stress = "I'm too tired" AND time = "10 min") OR (stress = "bedtime" AND time = "10 min")
    if (
      energy === 0 || // "Almost none"
      time === 3 || // "I just need the easiest option"
      (stress === 1 && time === 0) || // "I'm too tired to cook" AND "10 minutes"
      (stress === 4 && time === 0) // "I still have bedtime after this" AND "10 minutes"
    ) {
      return 'bareMinimum';
    }

    // 2. Low-Cleanup Dinner Night
    // Trigger if: Stress reason = "I don't want a messy kitchen" (unless Bare Minimum already matched)
    if (stress === 3) { // "I don't want a messy kitchen"
      return 'lowCleanup';
    }

    // 3. No-Complaints Dinner Night
    // Trigger if: Stress reason = "The kids might complain" (unless Bare Minimum or Low-Cleanup already matched)
    if (stress === 2) { // "The kids might complain"
      return 'noComplaints';
    }

    // 4. Shortcut Dinner Night
    // Trigger if: "I don't know what to make" OR "A little" energy OR "10 minutes" or "20 minutes" time
    // (unless Bare Minimum, Low-Cleanup, or No-Complaints already matched)
    if (
      stress === 0 || // "I don't know what to make"
      energy === 1 || // "A little"
      time === 0 || // "10 minutes"
      time === 1 // "20 minutes"
    ) {
      return 'shortcut';
    }

    // 5. Simple But Solid Dinner Night (fallback)
    // Trigger when: Energy = "Enough for something simple" or "I can cook if it's quick" AND Time = "20 minutes" or "30 minutes"
    if (
      (energy === 2 || energy === 3) && // "Enough for something simple" or "I can cook if it's quick"
      (time === 1 || time === 2) // "20 minutes" or "30 minutes"
    ) {
      return 'simpleButSolid';
    }

    // Default fallback (should rarely reach here given the broad Shortcut triggers)
    return 'simpleButSolid';
  };

  const resultType = determineResult();

  const results = {
    bareMinimum: {
      title: 'This is a bare-minimum dinner night',
      message: 'Tonight needs to be as easy as possible. This is not the night for a complicated recipe, extra dishes, or trying to prove anything through dinner. The goal is simple: get everyone fed in a way you can handle.',
      direction: 'Choose something with almost no prep: snack plates, eggs and toast, frozen food with fruit, leftovers, sandwiches, or pasta with sauce.',
      nextStep: 'When you get home, choose the option with the fewest steps.',
      closingLine: 'You do not have to make tonight harder than it needs to be.',
    },
    shortcut: {
      title: 'Tonight needs a shortcut',
      message: 'You do not need a brand-new dinner idea tonight. You need a shortcut that turns what you already have into something simple and doable.',
      direction: 'Look for one base, one protein, and one easy side. Think rice bowls, wraps, pasta, quesadillas, breakfast-for-dinner, or leftovers made easier.',
      nextStep: 'Start by choosing the base first: rice, pasta, bread, wraps, or eggs.',
      closingLine: 'A simple shortcut is still a real dinner plan.',
    },
    lowCleanup: {
      title: 'Tonight needs fewer dishes',
      message: 'Tonight, the best dinner may be the one that leaves the least mess. Dinner is only one part of the evening. You still need energy for the rest of the night.',
      direction: 'Choose something that uses one pan, one tray, paper plates, leftovers, sandwiches, wraps, frozen food, or snack plates.',
      nextStep: 'When you get home, choose the dinner that creates the fewest dishes.',
      closingLine: 'Less mess tonight can give you more room for the rest of the evening.',
    },
    noComplaints: {
      title: 'Tonight needs a familiar dinner',
      message: 'If the complaints are already stressing you out, tonight needs something familiar, flexible, and easy to adjust. You do not have to make dinner harder by choosing something brand new.',
      direction: 'Choose a familiar base and let everyone customize it. Try wraps, rice bowls, pasta, toast plates, quesadillas, or build-your-own snack plates.',
      nextStep: 'When you get home, choose the safest base first.',
      closingLine: 'Familiar is not boring tonight. It is helpful.',
    },
    simpleButSolid: {
      title: 'Tonight can be simple and still work',
      message: 'You have enough energy for something simple, but it still needs to be clear. Tonight does not need a perfect meal plan. It just needs one realistic dinner direction.',
      direction: 'Choose one simple meal that feels familiar: pasta, rice bowls, tacos, breakfast-for-dinner, soup and bread, sandwiches, or a quick stir-fry.',
      nextStep: 'When you get home, pick the main ingredient first and build around it.',
      closingLine: 'Simple can still feel steady.',
    },
  };

  const currentResult = results[resultType];

  const handleAnswer = (field, value) => {
    setAnswers({ ...answers, [field]: value });
  };

  const handleQuizComplete = () => {
    setScreen('result');
    setEmailSubmitted(false);
  };

  const handleEmailSubmit = (e) => {
    e.preventDefault();
    if (email.trim()) {
      setEmailSubmitted(true);
      setEmail('');
      setTimeout(() => {
        setEmailSubmitted(false);
      }, 3000);
    }
  };

  const resetQuiz = () => {
    setAnswers({
      location: null,
      stress: null,
      energy: null,
      time: null,
    });
    setScreen('home');
    setEmail('');
    setEmailSubmitted(false);
  };

  // Home Screen
  if (screen === 'home') {
    return (
      <div style={styles.homeContainer}>
        {/* Top bar with app name */}
        <div style={styles.appNameBar}>
          <h3 style={styles.appName}>Dinner Stress Check</h3>
        </div>

        {/* Main hero section */}
        <div style={styles.heroSection}>
          {/* Subtle background gradient element */}
          <div style={styles.heroBackground}></div>

          {/* Stress moment cards - the "before" state */}
          <div style={styles.stressCardsContainer}>
            <div style={styles.stressChip}>
              <span style={styles.stressIcon}>💼</span>
              <span>Work done</span>
            </div>
            <div style={styles.stressChip}>
              <span style={styles.stressIcon}>🍽️</span>
              <span>Dinner waiting</span>
            </div>
            <div style={styles.stressChip}>
              <span style={styles.stressIcon}>👧</span>
              <span>Kids hungry</span>
            </div>
            <div style={styles.stressChip}>
              <span style={styles.stressIcon}>🌙</span>
              <span>Bedtime next</span>
            </div>
          </div>

          {/* Main headline section */}
          <div style={styles.headlineSection}>
            <p style={styles.badge}>For tired moms before the evening rush</p>
            <h1 style={styles.homeHeadline}>Before you get home, make dinner feel lighter.</h1>
            <p style={styles.homeSubheadline}>
              A 60-second check for moms who are leaving work, thinking about dinner, and already feeling the evening pile up.
            </p>
          </div>

          {/* Transformation cue */}
          <div style={styles.transformationCue}>
            <div style={styles.cueBox}>
              <span style={styles.cueText}>60 seconds</span>
              <span style={styles.cueArrow}>→</span>
              <span style={styles.cueText}>one simple direction</span>
            </div>
          </div>

          {/* Start button */}
          <button
            style={styles.homeHeroButton}
            onClick={() => setScreen('quiz')}
          >
            Start
          </button>

          {/* Reassurance line */}
          <p style={styles.homeReassurance}>No planning. No guilt. Just a clearer way into tonight.</p>
        </div>
      </div>
    );
  }

  // Quiz Screen
  if (screen === 'quiz') {
    return (
      <div style={styles.container}>
        <div style={styles.quizContent}>
          <button style={styles.backButton} onClick={() => setScreen('home')}>← Back</button>

          {/* Question 1 */}
          {answers.location === null && (
            <div style={styles.questionBlock}>
              <h2 style={styles.questionTitle}>Where are you right now?</h2>
              <div style={styles.optionsGrid}>
                {[
                  { label: 'Leaving work', value: 0 },
                  { label: 'On my way home', value: 1 },
                  { label: 'Already home', value: 2 },
                  { label: 'Standing in the kitchen', value: 3 },
                ].map((option) => (
                  <button
                    key={option.value}
                    style={{
                      ...styles.optionButton,
                    }}
                    onClick={() => handleAnswer('location', option.value)}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Question 2 */}
          {answers.location !== null && answers.stress === null && (
            <div style={styles.questionBlock}>
              <h2 style={styles.questionTitle}>What is making dinner feel stressful tonight?</h2>
              <div style={styles.optionsGrid}>
                {[
                  { label: "I don't know what to make", value: 0 },
                  { label: "I'm too tired to cook", value: 1 },
                  { label: 'The kids might complain', value: 2 },
                  { label: "I don't want a messy kitchen", value: 3 },
                  { label: 'I still have bedtime after this', value: 4 },
                ].map((option) => (
                  <button
                    key={option.value}
                    style={styles.optionButton}
                    onClick={() => handleAnswer('stress', option.value)}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Question 3 */}
          {answers.stress !== null && answers.energy === null && (
            <div style={styles.questionBlock}>
              <h2 style={styles.questionTitle}>How much energy do you have?</h2>
              <div style={styles.optionsGrid}>
                {[
                  { label: 'Almost none', value: 0 },
                  { label: 'A little', value: 1 },
                  { label: 'Enough for something simple', value: 2 },
                  { label: "I can cook if it's quick", value: 3 },
                ].map((option) => (
                  <button
                    key={option.value}
                    style={styles.optionButton}
                    onClick={() => handleAnswer('energy', option.value)}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Question 4 */}
          {answers.energy !== null && answers.time === null && (
            <div style={styles.questionBlock}>
              <h2 style={styles.questionTitle}>How much time do you have?</h2>
              <div style={styles.optionsGrid}>
                {[
                  { label: '10 minutes', value: 0 },
                  { label: '20 minutes', value: 1 },
                  { label: '30 minutes', value: 2 },
                  { label: "I just need the easiest option", value: 3 },
                ].map((option) => (
                  <button
                    key={option.value}
                    style={styles.optionButton}
                    onClick={() => {
                      handleAnswer('time', option.value);
                      setTimeout(() => handleQuizComplete(), 300);
                    }}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  // Result Screen
  if (screen === 'result') {
    return (
      <div style={styles.container}>
        <div style={styles.resultContent}>
          <button style={styles.backButton} onClick={resetQuiz}>← Start over</button>

          <div style={styles.resultCard}>
            <h2 style={styles.resultTitle}>{currentResult.title}</h2>
            <p style={styles.resultMessage}>{currentResult.message}</p>

            <div style={styles.directionSection}>
              <h3 style={styles.sectionLabel}>Tonight's dinner direction</h3>
              <p style={styles.directionText}>{currentResult.direction}</p>
            </div>

            <div style={styles.nextStepSection}>
              <h3 style={styles.sectionLabel}>Your first tiny step</h3>
              <p style={styles.nextStepText}>{currentResult.nextStep}</p>
            </div>

            <div style={styles.closingLineSection}>
              <p style={styles.closingLineText}>{currentResult.closingLine}</p>
            </div>

            <div style={styles.ctaSection}>
              <p style={styles.ctaText}>Want the actual dinner picked for you?</p>
              <button style={styles.primaryButton} onClick={() => alert('Dinner, Decided app will open here (placeholder)')}>
                Pick Dinner
              </button>
            </div>
          </div>

          {/* Email Capture */}
          <div style={styles.emailSection}>
            <p style={styles.emailHeading}>Want me to send you more tiny dinner relief tools?</p>
            <form onSubmit={handleEmailSubmit} style={styles.emailForm}>
              <input
                type="email"
                placeholder="Your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                style={styles.emailInput}
                required
              />
              <div style={styles.emailButtonContainer}>
                <button type="submit" style={styles.emailButton}>
                  Get Tips
                </button>
              </div>
            </form>
            {emailSubmitted && <p style={styles.successMessage}>✓ Thanks! Check your email.</p>}
            <p style={styles.emailSmallText}>No spam. Just simple tools for the nights dinner feels like too much.</p>
          </div>

          <button style={styles.secondaryButton} onClick={() => setScreen('quiz')}>
            Retake the check
          </button>
        </div>
      </div>
    );
  }
};

const styles = {
  homeContainer: {
    minHeight: '100vh',
    backgroundColor: '#F2F6F4',
    padding: '0',
    margin: '0',
    fontFamily: '"Segoe UI", "Helvetica Neue", sans-serif',
    display: 'flex',
    flexDirection: 'column',
    position: 'relative',
    overflow: 'hidden',
  },
  appNameBar: {
    padding: '24px 24px 0 24px',
    textAlign: 'center',
    position: 'relative',
    zIndex: '10',
  },
  appName: {
    fontSize: '12px',
    fontWeight: '700',
    color: '#5F7A72',
    margin: '0',
    letterSpacing: '0.8px',
    textTransform: 'uppercase',
  },
  heroSection: {
    flex: '1',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'flex-start',
    alignItems: 'center',
    padding: '40px 24px 48px 24px',
    position: 'relative',
    zIndex: '2',
  },
  heroBackground: {
    position: 'absolute',
    top: '0',
    left: '0',
    right: '0',
    height: '320px',
    background: 'linear-gradient(135deg, #DDE9E5 0%, #E8F1F6 100%)',
    borderRadius: '0 0 48px 48px',
    zIndex: '-1',
  },
  stressCardsContainer: {
    display: 'flex',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: '11px',
    marginBottom: '48px',
    maxWidth: '500px',
  },
  stressChip: {
    backgroundColor: '#FFFFFF',
    border: '1px solid #D9E8E1',
    borderRadius: '24px',
    padding: '10px 17px',
    fontSize: '13px',
    fontWeight: '500',
    color: '#3D5F56',
    boxShadow: '0 2px 8px rgba(61, 95, 86, 0.08)',
    whiteSpace: 'nowrap',
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    transition: 'all 0.2s ease',
  },
  stressIcon: {
    fontSize: '14px',
    display: 'inline-block',
  },
  headlineSection: {
    textAlign: 'center',
    marginBottom: '44px',
    maxWidth: '500px',
    paddingLeft: '16px',
    paddingRight: '16px',
  },
  badge: {
    fontSize: '10px',
    fontWeight: '700',
    color: '#5F7A72',
    margin: '0 0 20px 0',
    letterSpacing: '0.5px',
    textTransform: 'uppercase',
    display: 'block',
  },
  homeHeadline: {
    fontSize: '31px',
    fontWeight: '700',
    color: '#1D2B29',
    margin: '0 0 16px 0',
    lineHeight: '1.32',
    letterSpacing: '-0.4px',
  },
  homeSubheadline: {
    fontSize: '15px',
    color: '#5A6F68',
    lineHeight: '1.7',
    margin: '0',
    fontWeight: '400',
  },
  transformationCue: {
    display: 'flex',
    justifyContent: 'center',
    marginBottom: '48px',
    maxWidth: '500px',
    width: '100%',
    paddingLeft: '16px',
    paddingRight: '16px',
  },
  cueBox: {
    backgroundColor: '#F8FBFA',
    border: '1.5px solid #D9E8E1',
    borderRadius: '20px',
    padding: '15px 28px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '14px',
    boxShadow: '0 3px 12px rgba(61, 95, 86, 0.06)',
  },
  cueText: {
    fontSize: '13px',
    fontWeight: '700',
    color: '#3D5F56',
  },
  cueArrow: {
    fontSize: '16px',
    color: '#8B9F96',
    fontWeight: '300',
  },
  homeHeroButton: {
    paddingLeft: '52px',
    paddingRight: '52px',
    paddingTop: '16px',
    paddingBottom: '16px',
    fontSize: '16px',
    fontWeight: '700',
    color: '#FFFFFF',
    backgroundColor: '#3D5F56',
    border: 'none',
    borderRadius: '16px',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    boxShadow: '0 6px 20px rgba(61, 95, 86, 0.22)',
    marginBottom: '28px',
    display: 'inline-block',
    letterSpacing: '0.3px',
  },
  homeReassurance: {
    fontSize: '13px',
    color: '#7B8D87',
    fontWeight: '400',
    margin: '0',
    textAlign: 'center',
    maxWidth: '340px',
    lineHeight: '1.6',
  },
  container: {
    minHeight: '100vh',
    backgroundColor: '#F4F7F3',
    padding: '0',
    margin: '0',
    fontFamily: '"Segoe UI", "Helvetica Neue", sans-serif',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'flex-start',
    position: 'relative',
    overflow: 'hidden',
  },
  quizContent: {
    width: '100%',
    maxWidth: '500px',
    padding: '20px 24px 40px',
  },
  resultContent: {
    width: '100%',
    maxWidth: '500px',
    padding: '20px 24px 40px',
  },
  primaryButton: {
    paddingLeft: '32px',
    paddingRight: '32px',
    paddingTop: '13px',
    paddingBottom: '13px',
    fontSize: '15px',
    fontWeight: '600',
    color: '#FFFFFF',
    backgroundColor: '#3D5F56',
    border: 'none',
    borderRadius: '11px',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    boxShadow: '0 3px 10px rgba(61, 95, 86, 0.18)',
    display: 'inline-block',
  },
  secondaryButton: {
    width: '100%',
    padding: '14px 24px',
    fontSize: '15px',
    fontWeight: '600',
    color: '#3D5F56',
    backgroundColor: 'transparent',
    border: '1.5px solid #3D5F56',
    borderRadius: '12px',
    cursor: 'pointer',
    marginTop: '16px',
    transition: 'all 0.3s ease',
  },
  backButton: {
    fontSize: '15px',
    color: '#7B8D87',
    backgroundColor: 'transparent',
    border: 'none',
    cursor: 'pointer',
    marginBottom: '24px',
    fontWeight: '500',
    padding: '0',
    transition: 'color 0.2s ease',
  },
  questionBlock: {
    animation: 'fadeIn 0.4s ease',
  },
  questionTitle: {
    fontSize: '20px',
    fontWeight: '600',
    color: '#1F2D2B',
    margin: '0 0 24px 0',
    lineHeight: '1.4',
  },
  optionsGrid: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
  },
  optionButton: {
    padding: '16px 20px',
    fontSize: '15px',
    fontWeight: '500',
    color: '#1F2D2B',
    backgroundColor: '#FFFFFF',
    border: '1px solid #C9DCD4',
    borderRadius: '12px',
    cursor: 'pointer',
    textAlign: 'left',
    transition: 'all 0.3s ease',
    boxShadow: '0 1px 3px rgba(0, 0, 0, 0.05)',
  },
  resultCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: '16px',
    padding: '32px 24px',
    marginBottom: '32px',
    boxShadow: '0 2px 12px rgba(0, 0, 0, 0.06)',
  },
  resultTitle: {
    fontSize: '24px',
    fontWeight: '600',
    color: '#1F2D2B',
    margin: '0 0 16px 0',
    lineHeight: '1.3',
  },
  resultMessage: {
    fontSize: '15px',
    color: '#4F625D',
    lineHeight: '1.7',
    margin: '0 0 28px 0',
    fontWeight: '400',
  },
  directionSection: {
    marginBottom: '24px',
    paddingBottom: '24px',
    borderBottom: '1px solid #C9DCD4',
  },
  nextStepSection: {
    marginBottom: '28px',
  },
  closingLineSection: {
    marginBottom: '28px',
    paddingTop: '24px',
    borderTop: '1px solid #C9DCD4',
  },
  sectionLabel: {
    fontSize: '13px',
    fontWeight: '700',
    color: '#7B8D87',
    textTransform: 'uppercase',
    letterSpacing: '0.5px',
    margin: '0 0 8px 0',
  },
  directionText: {
    fontSize: '15px',
    color: '#4F625D',
    lineHeight: '1.7',
    margin: '0',
    fontWeight: '400',
  },
  nextStepText: {
    fontSize: '15px',
    color: '#4F625D',
    lineHeight: '1.7',
    margin: '0',
    fontWeight: '400',
  },
  closingLineText: {
    fontSize: '15px',
    color: '#1F2D2B',
    lineHeight: '1.7',
    margin: '0',
    fontWeight: '500',
    fontStyle: 'italic',
  },
  ctaSection: {
    backgroundColor: '#F8FBFA',
    borderRadius: '12px',
    padding: '20px 16px',
    textAlign: 'center',
    marginBottom: '24px',
  },
  ctaText: {
    fontSize: '15px',
    color: '#4F625D',
    margin: '0 0 16px 0',
    fontWeight: '500',
  },
  emailSection: {
    backgroundColor: '#FFFFFF',
    borderRadius: '16px',
    padding: '28px 24px',
    marginBottom: '20px',
    boxShadow: '0 2px 12px rgba(0, 0, 0, 0.06)',
  },
  emailHeading: {
    fontSize: '15px',
    fontWeight: '600',
    color: '#1F2D2B',
    margin: '0 0 16px 0',
  },
  emailForm: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
    marginBottom: '12px',
  },
  emailButtonContainer: {
    display: 'flex',
    justifyContent: 'center',
    marginTop: '2px',
  },
  emailInput: {
    padding: '14px 16px',
    fontSize: '15px',
    border: '1px solid #C9DCD4',
    borderRadius: '10px',
    fontFamily: 'inherit',
    color: '#1F2D2B',
    backgroundColor: '#FFFFFF',
  },
  emailButton: {
    paddingLeft: '32px',
    paddingRight: '32px',
    paddingTop: '13px',
    paddingBottom: '13px',
    fontSize: '15px',
    fontWeight: '600',
    color: '#FFFFFF',
    backgroundColor: '#3D5F56',
    border: 'none',
    borderRadius: '11px',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    boxShadow: '0 3px 10px rgba(61, 95, 86, 0.18)',
    display: 'inline-block',
  },
  emailSmallText: {
    fontSize: '12px',
    color: '#7B8D87',
    margin: '0',
    fontWeight: '400',
    lineHeight: '1.5',
  },
  successMessage: {
    fontSize: '14px',
    color: '#7a9b6f',
    fontWeight: '500',
    textAlign: 'center',
    margin: '12px 0 0 0',
  },
};

export default DinnerStressCheck;