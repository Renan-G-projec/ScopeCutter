// Ad Maiorem Dei Gloriam!

// local storage copy for data performance
const scoresByProject = 15;
const cache = JSON.parse(localStorage.getItem("data")) || {score: 0};

const projectForm = document.getElementsByClassName("project-creation")[0];
const projectFocused = document.getElementsByClassName("focus-project")[0];

const projectNameInput =  document.getElementById("project-name-input");
const featuresInput = document.getElementsByClassName("feature-input");

const projectNameLabel = document.getElementById("project-name");
const featuresLabel = document.getElementsByClassName("feature-content");

const lockBtn = document.getElementById("lock-btn");
const concludeBtn = document.getElementById("conclude-btn");

const checkboxes = document.getElementsByClassName("feature-check");
const scoreElement = document.getElementById("score");

function setProjectForm() {
    projectForm.style.display = "block";
    projectFocused.style.display = "none";
    
    updateButtonState(lockBtn, validateForm);
}
function setProjectFocused() {
    const actualData = cache.project;
    projectNameLabel.innerText = actualData.name;
    [...featuresLabel].forEach((val, index) => featuresLabel[index].innerText = actualData.features[index]);
     
    projectForm.style.display = "none";
    projectFocused.style.display = "block";  
    
    concludeBtn.innerText = `Mark Victory! (+ ${scoresByProject} score)`
    updateButtonState(concludeBtn, validateCheckboxes);
}

function getProjectFormObject() {
    const object = {};
    object.name = projectNameInput.value;
    // We need to convert to a array
    object.features = [...featuresInput].map(element => element.value);

    return object;
}

function save() {
    localStorage.setItem("data", JSON.stringify(cache));
}

function saveData(object) { 
    cache.project = object;
    save();
}

function deleteData() {
    delete cache.project;
    save();
}

function validateForm() {
    const form = getProjectFormObject();

    const validName = form.name && form.name.length >= 3;
    if (!validName) return false;

    const validFeatures = form.features.reduce((prev, current) => {
        return prev && (current?.length > 3);
    }, true);
    if (!validFeatures) return false;

    return true;
}

function validateCheckboxes() {
    const valid = [...checkboxes].every((element) => element.checked);
    return valid;
}

function render() {
    if (cache.project) {
        setProjectFocused();
    } else {
        setProjectForm();
    }

    scoreElement.innerText = cache.score;
}

function updateButtonState(btn, cb) {
    if (!cb()) {
        btn.disabled = true;
    } else {
        btn.disabled = false;
    }
}

lockBtn.addEventListener("click", () => {
    if (!validateForm()) return;
    saveData(getProjectFormObject());
    render();
});

concludeBtn.addEventListener("click", () => {
    if (!validateCheckboxes()) return;
    cache.score += scoresByProject;
    deleteData();
    render();
});

projectForm.addEventListener("input", (ev) => {
    if (ev.target.tagName === "INPUT") {
        updateButtonState(lockBtn, validateForm)
    }
})

projectFocused.addEventListener("input", (ev) => {
    if (ev.target.tagName === "INPUT") {
        updateButtonState(concludeBtn, validateCheckboxes);
    }
})

render();