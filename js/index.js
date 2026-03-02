var bookmarkName = document.querySelector("#bookmarkName");
var bookmarkURL = document.querySelector("#bookmarkURL");
var submitBtn = document.querySelector("#submitBtn");
var layerAlert = document.querySelector("#layerAlert");
var closeLayer = document.querySelector("#closeBtn");
var tableContent = document.querySelector("#tableContent");

var bookmarkList = JSON.parse(localStorage.getItem("bookmarks")) || [];
showBookmarks();

// submit btn
submitBtn.addEventListener("click", function () {
  var bookmarkNameVal = bookmarkName.value;
  var bookmarkURLVal = bookmarkURL.value;

  if (bookmarkNameVal == "" || bookmarkURLVal == "") {
    layerAlert.classList.remove("d-none");
  } else {
    var bookMark = {
      name: bookmarkNameVal,
      url: bookmarkURLVal,
    };
    // check valid data

    var isValidData = validData();

    if (isValidData) {
      bookmarkList.push(bookMark);
      localStorage.setItem("bookmarks", JSON.stringify(bookmarkList));
      clear();
      showBookmarks();
      console.log(bookmarkList);
    } else {
      layerAlert.classList.remove("d-none");
    }
  }
});

// check valid data
function validData() {
  if (validName() && validURL()) {
    return true;
  }
  return false;
}

function validName() {
  var regexName = /^\w{3,}$/;
  if (regexName.test(bookmarkName.value)) {
    bookmarkName.classList.add("is-valid");
    bookmarkName.classList.remove("is-invalid");

    return true;
  }
  bookmarkName.classList.add("is-invalid");
  bookmarkName.classList.remove("is-valid");
  return false;
}

function validURL() {
  var regexUrl =
    /(https?:\/\/(?:www\.|(?!www))[a-zA-Z0-9][a-zA-Z0-9-]+[a-zA-Z0-9]\.[^\s]{2,}|www\.[a-zA-Z0-9][a-zA-Z0-9-]+[a-zA-Z0-9]\.[^\s]{2,}|https?:\/\/(?:www\.|(?!www))[a-zA-Z0-9]+\.[^\s]{2,}|www\.[a-zA-Z0-9]+\.[^\s]{2,})/;
  if (regexUrl.test(bookmarkURL.value)) {
    bookmarkURL.classList.add("is-valid");
    bookmarkURL.classList.remove("is-invalid");

    return true;
  }
  bookmarkURL.classList.add("is-invalid");
  bookmarkURL.classList.remove("is-valid");
  return false;
}

// close layer
closeLayer.addEventListener("click", function () {
  layerAlert.classList.add("d-none");
});

// show bookmarks
function showBookmarks() {
  var cartona = "";

  for (var i = 0; i < bookmarkList.length; i++) {
    cartona += `
            <tr>
              <td>${i + 1}</td>
              <td>${bookmarkList[i].name}</td>
              <td><button class="btn btn-success" onclick='visitUrl("${
                bookmarkList[i].url
              }")'>visit</button></td>
              <td><button class="btn btn-danger" onclick='deleteBookmark("${i}")'>Delete</button></td>
            </tr>
            `;
  }

  tableContent.innerHTML = cartona;
}

// go to page
function visitUrl(url) {
  window.open(url);
}

function deleteBookmark(index) {
  bookmarkList.splice(index, 1);
  localStorage.setItem("bookmarks", JSON.stringify(bookmarkList));
  showBookmarks();
}

function clear() {
  bookmarkName.value = null;
  bookmarkURL.value = null;
  bookmarkName.classList.remove("is-valid");
  bookmarkURL.classList.remove("is-valid");
}

bookmarkName.addEventListener("keyup", validName);
bookmarkURL.addEventListener("keyup", validURL);
