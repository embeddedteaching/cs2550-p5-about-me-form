/*
  Document Changes:
  -New file that defines form validation logic
  -Created maps to correspond input element with either a required
  message or format message if not both.
  -If validation passes, hides form and displays success message
  -Displays field wise errors if needed
*/

const inputIdToRequiredMessage = new Map([
  ["home-form-first-name", "First Name is Required"],
  ["home-form-last-name", "Last Name is Required"],
  ["home-form-staddr", "Address is Required"],
  ["home-form-city", "City is Required"],
  ["home-form-state", "State is Required"],
  ["home-form-zipcode", "Zip Code is Required"],
  ["home-form-phonenum", "Phone Number is Required"],
  ["home-form-email", "Email Address is Required"],
  ["home-form-qheardother", "Reason Required"]
]);
const checkboxRequiredMessage = "You must select at least one!";
const checkboxOtherRequiredMessage = "Reason Required";

const inputIdToFormatMessage = new Map([
  ["home-form-state", "Not a valid State, enter two digit code e.g., UT"],
  ["home-form-zipcode", "Malformed zip-code, please use either ##### or #####-####"],
  ["home-form-phonenum", "Phone number format is bad, please use ###-###-####"],
  ["home-form-email", "Email format is bad, please use account@domain.(com,gov,edu,io, or net)"],
]);

let phoneRegex = /^\d{3}-\d{3}-\d{4}$/;
let emailRegex = /[\w]*@[\w]*.{1}(com|gov|edu|io|net){1}/;
let zipCodeRegex = /(?<zip1>\d{5})([-]?(?<zip2>\d{4}))?(?<ERROR>.+)?/

const stateAbbreviations = [
  'AL', 'AK', 'AS', 'AZ', 'AR', 'CA', 'CO', 'CT', 'DE', 'DC', 'FM', 'FL', 'GA',
  'GU', 'HI', 'ID', 'IL', 'IN', 'IA', 'KS', 'KY', 'LA', 'ME', 'MH', 'MD', 'MA',
  'MI', 'MN', 'MS', 'MO', 'MT', 'NE', 'NV', 'NH', 'NJ', 'NM', 'NY', 'NC', 'ND',
  'MP', 'OH', 'OK', 'OR', 'PW', 'PA', 'PR', 'RI', 'SC', 'SD', 'TN', 'TX', 'UT',
  'VT', 'VI', 'VA', 'WA', 'WV', 'WI', 'WY'
];
let form = null;
let successMsg = null;

// Events

function initFormValidation(formId, successId) {
  // Assign elements of the form and success message based on id
  form = document.getElementById(formId);
  successMsg = document.getElementById(successId);

  // Grab all inputs of the form, add a change handler for validation
  let formInputs = document.querySelectorAll("#" + formId + " input");
  for (formInput of formInputs) {
    formInput.addEventListener("change", formFieldChangeHandler);
  }
  // Add the submit button as a handler
  form.addEventListener("submit", submitForm);
}

function formFieldChangeHandler(event) {
  // The event field has changed, check required validation
  let field = event.currentTarget;
  checkRequired(field.id, inputIdToRequiredMessage.get(field.id));
  // If the field hasn't been validated then add validation class only once
  if (!field.classList.contains("was-validated")) {
    field.classList.add("was-validated");
  }
}

function submitForm(event) {
  // Form has been requested to submit
  let form = event.currentTarget;

  event.stopPropagation();
  event.preventDefault();

  validateForm();

  if (form.checkValidity()) {
    form.style.setProperty("display", "none");
    successMsg.style.setProperty("display", "block");
  }
}

// Helpers

function validateForm() {
  // Grab all inputs to validate both required and formatting
  let formInputs = document.querySelectorAll("#" + form.id + " input");

  // Check if each for passes required field, for those that require
  // format checking, perform that as well
  for (formInput of formInputs) {
    checkRequired(formInput.id, inputIdToRequiredMessage.get(formInput.id));
    if (inputIdToFormatMessage.get(formInput.id) != null) {
      checkFormat(formInput.id, inputIdToFormatMessage.get(formInput.id));
    }
  }
}

function checkRequired(id, message) {
  // Check if content is present in field
  let field = document.getElementById(id);
  let valid = false;
  let type = field.type;

  // Check presence in the case of text or checkbox
  switch (type) {
    case 'text':
    case 'password':
      // If the password is not empty, then it's valid (present)
      // The condition where the checkbox is not the other textbox
      if (field.id != "home-form-other-checkbox") {
        if (field.value != "") {
          valid = true;
        }
      }
      // The condition where the checkbox is the other textbox
      else {
        let checkboxOption = document.getElementById("home-form-qheardother");
        // If there is text but it's not checked then ignore
        if (!checkboxOption.checked) {
          valid = true;
        }
        // Otherwise must be checked, then see if the value is not empty
        else if (field.value != "") {
          valid = true;
          // Ensure anything related to the button is cleared
          setElementValidity(checkboxOption.id, valid, "");
        }
      }
      break;
    case 'checkbox':
    case 'radio':
      message = checkboxRequiredMessage;
      let checkboxes = document.querySelectorAll("input[name=\"" + field.name + "\"]");
      let textOther = document.getElementById("home-form-other-checkbox");
      let textOtherCheckBox = checkboxes[checkboxes.length - 1];
      id = textOtherCheckBox.id;

      // If there is at least one checkbox then is valid (present)
      for (checkbox of checkboxes) {
        if (checkbox.checked) {
          valid = true;
          break;
        }
      }

      // Check if the bottom checkbox is clicked, change message if error
      if (textOtherCheckBox.checked) {
        setElementValidity(id, valid, message);
        
        if (textOther.value == "") {
          message = checkboxOtherRequiredMessage;
          valid = false;
        }
      }
      else {
        setElementValidity(id, true, message);
      }

      break;
  }

  // report error message if not valid
  setElementValidity(id, valid, message);
  return valid;
}

function checkFormat(id, message) {
  // Requires format check based on the field
  let field = document.getElementById(id);
  let valid = false;
  let type = field.type;

  switch (id) {
    case 'home-form-state':
      // Check if the state included is within the allowed selections
      valid = stateAbbreviations.includes(field.value.toUpperCase());
      break;
    case 'home-form-zipcode':
      // Check zipcode format
      valid = zipCodeRegex.test(field.value);
      break;
    case 'home-form-phonenum':
      // Check phone number format
      valid = phoneRegex.test(field.value);
      break;
    case 'home-form-email':
      // Check email format
      valid = emailRegex.test(field.value);
      break;
  }

  // report error message if not valid
  setElementValidity(id, valid, message);
  return valid;
}

function setElementValidity(id, valid, message) {
  // If the field was not valid then throw error message
  let field = document.getElementById(id);
  let errorMsg;
  if (field.type != "checkbox") {
    errorMsg = document.querySelector("#" + field.id + " + " + ".form-entity-error-msg");
  }
  else {
    errorMsg = document.querySelector("#home-form-qheardother + .form-entity-error-msg");
  }

  if (valid) {
    field.setCustomValidity("");

    if (errorMsg && errorMsg.innerText != "") {
      errorMsg.innerText = "";
    }
  }
  else {
    field.setCustomValidity(message);

    if (errorMsg && errorMsg.innerText == "") {
      errorMsg.innerText = message;
    }
  }
}
