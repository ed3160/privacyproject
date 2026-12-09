// A local, educational self-check; answers are never persisted or transmitted.
const questions = [
  { title: 'Is your profile restricted to followers only or only yourself?', help: 'Check both your profile and activity visibility; these may be separate settings.', advice: 'Review your profile and activity visibility and choose an audience you trust. Check past activities too.' },
  { title: 'Have you protected routes near places you visit often?', help: 'Consider your home, workplace, school, and other sensitive locations.', advice: 'Review map visibility near sensitive places and check older routes. Hidden endpoints can still reveal an approximate area.' },
  { title: 'Does your profile reveal where you were at a specific time and date?', choices: [['0', 'Yes'], ['1', 'Not sure'], ['2', 'No']], help: 'Start times and repeated activity dates can reveal a routine.', advice: 'Consider hiding start times and limiting the audience for activity history. Dates can still reveal patterns.' },
  { title: 'Do you personally know everyone who follows you?', help: 'Consider your existing followers as well as new requests.', advice: 'Review your profile visibility and existing followers; remove people you do not want in your audience.' },
  { title: 'Have you checked what your profile reveals alongside your other accounts?', help: 'Names, schools, workplaces, and photos can connect profiles.', advice: 'Review your bio and other public profiles for details that could link your identity and activities.' },
  { title: 'How often do you review older posts and details you’ve shared, and who can see them?', choices: [['2', 'Regularly'], ['1', 'Occasionally / not sure'], ['0', 'Rarely or never']], help: 'Maps, elevation, heart rate, and pace can remain visible even when some details are hidden.', advice: 'Review hidden details and older activities individually, including maps and health data.' },
];

export function setupQuestionnaire() {
  const form = document.getElementById('privacy-form');
  const container = document.getElementById('privacy-questions');
  const result = document.getElementById('privacy-result');
  // Visibility and route exposure carry the most weight in this self-check.
  const weights = [25, 25, 15, 15, 10, 10];
  const choices = [['2', 'Yes'], ['1', 'Partly / not sure'], ['0', 'Not yet']];
  container.innerHTML = questions.map((q, i) => `
    <fieldset class="check-question">
      <legend><span>${String(i + 1).padStart(2, '0')}</span> ${q.title}</legend>
      <p id="check-help-${i}">${q.help}</p>
      <div class="check-options">${(q.choices || choices).map(([value, label]) => `<label><input type="radio" name="q${i}" value="${value}" aria-describedby="check-help-${i}" required> <span>${label}</span></label>`).join('')}</div>
    </fieldset>`).join('');
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const answers = new FormData(form);
    const values = questions.map((_, i) => Number(answers.get(`q${i}`)));
    const score = Math.round(values.reduce((sum, value, i) => sum + (value / 2) * weights[i], 0));
    const nextSteps = questions.filter((_, i) => values[i] < 2);
    result.innerHTML = `<p class="result-kicker">Your privacy self-check</p>
      <h3>${score}<span>%</span></h3>
      <div class="score-scale" role="img" aria-label="Privacy self-check score: ${score} percent"><span class="score-marker" style="--score: ${score}%"></span></div>
      <p>${score >= 80 ? 'You’ve taken several helpful precautions.' : score >= 40 ? 'This is a good start, but there are a few areas to review.' : 'There are several steps you can take to improve your privacy.'}</p>
      <p>This is a reflection of your answers, not a measurement of your actual safety. Even a high score cannot eliminate risk.</p>
      <h4>${nextSteps.length ? 'Consider these next steps' : 'Keep reviewing'}</h4>
      ${nextSteps.length ? `<ul>${nextSteps.map((q) => `<li>${q.advice}</li>`).join('')}</ul>` : '<p>Revisit your settings, followers, and older activities periodically, especially when your circumstances change.</p>'}
      <p><a href="#privacy-settings">Return to the settings guide</a></p>`;
    result.hidden = false;
    result.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
  });
}
