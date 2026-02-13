let queue = [];
let tokenNumber = 1;

function addPatient() {
    const name = document.getElementById("patientName").value;

    if (name === "") {
        alert("Please enter your name");
        return;
    }

    const patient = {
        token: tokenNumber,
        name: name
    };

    queue.push(patient);
    document.getElementById("tokenDisplay").innerText =
        `Your Token Number is: ${tokenNumber}`;

    tokenNumber++;
    document.getElementById("patientName").value = "";
    updateQueue();
}

function updateQueue() {
    const list = document.getElementById("queueList");
    if (!list) return;

    list.innerHTML = "";
    queue.forEach(p => {
        const li = document.createElement("li");
        li.innerText = `Token ${p.token} - ${p.name}`;
        list.appendChild(li);
    });
}

function callNext() {
    if (queue.length === 0) {
        document.getElementById("currentPatient").innerText = "No patients";
        return;
    }

    const next = queue.shift();
    document.getElementById("currentPatient").innerText =
        `Token ${next.token} - ${next.name}`;
}