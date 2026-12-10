const form = document.querySelector('.feedback-form');
const email = document.querySelector('.feedback-email');
const message = document.querySelector('.feedback-message');

const formData = { email: '', message: '' };

form.addEventListener('input', e => {
  const attribute = e.target.getAttribute('name');
  formData[attribute] = e.target.value;
  localStorage.setItem('feedback-form-state', JSON.stringify(formData));
});

if (localStorage.getItem('feedback-form-state')) {
  const feedbackState = localStorage.getItem('feedback-form-state');
  const feedbackStateParse = JSON.parse(feedbackState);
  formData.email = feedbackStateParse.email;
  formData.message = feedbackStateParse.message;
  email.value = feedbackStateParse.email;
  message.value = feedbackStateParse.message;
}

form.addEventListener('submit', e => {
  e.preventDefault();

  if (formData.email === '' || formData.message === '') {
    alert('Fill please all fields');
  } else {
    console.log(formData);
    localStorage.removeItem('feedback-form-state');
    form.reset();
    formData.email = '';
    formData.message = '';
  }
});
