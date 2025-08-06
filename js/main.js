/*
  Document Changes:
  Code is organized more to it's purpose. The purpose of the main is
  to initialize objects/scripts. Adds the form validation initialization.
*/

document.addEventListener("DOMContentLoaded", function() {
  initPageDisplay();
  initFormValidation("home-form", "home-form-success");
});
