const form = document.querySelector('.feedback-form');
const email = document.querySelector('.feedback-email');
const message = document.querySelector('.feedback-message');

const formState = { email: '', message: '' };

form.addEventListener('input', e => {
  const attribute = e.target.getAttribute('name');
  formState[attribute] = e.target.value.trim();
  localStorage.setItem('feedback-form-state', JSON.stringify(formState));
});

if (localStorage.getItem('feedback-form-state')) {
  const feedbackState = localStorage.getItem('feedback-form-state');
  const feedbackStateParse = JSON.parse(feedbackState);
  formState.email = feedbackStateParse.email;
  formState.message = feedbackStateParse.message;
  email.value = feedbackStateParse.email;
  message.value = feedbackStateParse.message;
}

form.addEventListener('submit', e => {
  e.preventDefault();

  if (formState.email === '' || formState.message === '') {
    alert('Fill please all fields');
  } else {
    console.log(formState);
    localStorage.removeItem('feedback-form-state');
    form.reset();
    formState.email = '';
    formState.message = '';
  }
});
