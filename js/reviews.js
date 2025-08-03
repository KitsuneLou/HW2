function handleDeleteReview(event) {
  const form = event.target;
  if (form.classList.contains('delete-review-form')) {
    event.preventDefault();
    const reviewIdDeleted = form.getAttribute('data-review-id');
    const formData = new FormData(form);
    
    function handleDeleteResponse(data) {
      return onJson(data, reviewIdDeleted);
    }
    
    fetch(form.action, {
      method: 'POST',
      headers: {
        'X-CSRF-TOKEN': form.querySelector('input[name="_token"]').value,
        'Accept': 'application/json',
      },
      body: formData
    })
    .then(onResponse)
    .then(handleDeleteResponse);
  }
}

function onResponse(response) {
  return response.json();
}

function onJson(data, reviewIdDeleted) {
  const reviewDiv = document.querySelector('.review[data-review-id="' + reviewIdDeleted + '"]');
  if (reviewDiv) reviewDiv.remove();
}

function reviews() {
  document.addEventListener('submit', handleDeleteReview);
}

