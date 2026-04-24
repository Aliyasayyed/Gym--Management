let members = JSON.parse(localStorage.getItem("members")) || [];

function addMember() {
    let name = document.getElementById("name").value;
    let plan = document.getElementById("plan").value;

    if (name === "" || plan === "") {
        alert("Please fill all fields");
        return;
    }

    let member = { name, plan };
    members.push(member);

    localStorage.setItem("members", JSON.stringify(members));

    // clear inputs
    document.getElementById("name").value = "";
    document.getElementById("plan").value = "";

    displayMembers();
}

function displayMembers() {
    let list = document.getElementById("memberList");
    list.innerHTML = "";

    // total members
    document.getElementById("total").textContent =
        "Total Members: " + members.length;

    if (members.length === 0) {
        list.innerHTML = "<p>No members found</p>";
        return;
    }

    members.forEach((m, index) => {
        let li = document.createElement("li");

        li.innerHTML = `
        <span>${m.name} - ${m.plan}</span>
        <div>
            <button onclick="editMember(${index})">Edit</button>
            <button onclick="deleteMember(${index})">X</button>
        </div>
        `;

        list.appendChild(li);
    });
}

function deleteMember(index) {
    members.splice(index, 1);
    localStorage.setItem("members", JSON.stringify(members));
    displayMembers();
}

function editMember(index) {
    let newName = prompt("Enter new name:", members[index].name);
    let newPlan = prompt("Enter new plan:", members[index].plan);

    if (
        newName !== null &&
        newPlan !== null &&
        newName !== "" &&
        newPlan !== ""
    ) {
        members[index].name = newName;
        members[index].plan = newPlan;

        localStorage.setItem("members", JSON.stringify(members));
        displayMembers();
    }
}

function searchMember() {
    let value = document.getElementById("search").value.toLowerCase();
    let items = document.querySelectorAll("#memberList li");

    items.forEach((li) => {
        if (li.textContent.toLowerCase().includes(value)) {
            li.style.display = "flex";
        } else {
            li.style.display = "none";
        }
    });
}

// initial load
displayMembers();