// Countdown to June 6, 2027 at 4:00 PM PDT
const eventDate = new Date('2027-06-06T16:00:00-07:00').getTime();
// Party ends at 11:30 PM PDT
const eventEnd = new Date('2027-06-06T23:30:00-07:00').getTime();

// Track which finished state is displayed so we don't re-parse innerHTML
// every second during the ~7.5h party window.
let finishedState = null;

function updateCountdown() {
  const now = new Date().getTime();
  const distance = eventDate - now;

  // If countdown is finished, show the final message and stop.
  // Must happen before the DOM updates below: the countdown element's
  // children are replaced here, so getElementById('days') etc. are null
  // on subsequent ticks and would throw a TypeError every second.
  if (distance < 0) {
    const over = now > eventEnd;
    const state = over ? 'over' : 'live';
    if (finishedState !== state) {
      finishedState = state;
      document.getElementById('countdown').innerHTML = over
        ? '<div class="countdown-over"><h3>That\u2019s a wrap \u2014 thanks for coming!</h3><p>Watch this page for the next AcklerFest.</p></div>'
        : '<div class="countdown-over"><h3>The party has started!</h3><p>Come on over \u2014 the grill is hot.</p></div>';
    }
    // Keep ticking while underway so the message flips to "wrap" without a reload.
    if (over) clearInterval(timer);
    return;
  }

  // Calculate time units
  const days = Math.floor(distance / (1000 * 60 * 60 * 24));
  const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((distance % (1000 * 60)) / 1000);

  // Update the DOM
  document.getElementById('days').textContent = days;
  document.getElementById('hours').textContent = hours;
  document.getElementById('minutes').textContent = minutes;
  document.getElementById('seconds').textContent = seconds;
}

// Update countdown every second
const timer = setInterval(updateCountdown, 1000);

// Initial call
updateCountdown();
