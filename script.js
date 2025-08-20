import Action from "./classes/Action.js";
import ActionManager from "./classes/ActionManager.js";

let manager = new ActionManager();

// display transactions in table
function actionsToTable() {
    document.getElementById("tableBody").innerHTML = "";
    for (let action of manager.actions) {
        document.getElementById("tableBody").innerHTML +=
        `<tr class="${action.type == "income" ? "text-success" : "text-danger"}">
            <td>${action.description}</td>
            <td>${action.amount} &#8362;</td>
            <td class="actionIcon" onclick="updateAmount(${action.id})"><i class="fa-solid fa-pen-to-square text-secondary"></i></td>
            <td class="actionIcon" onclick="deleteAction(${action.id})"><i class="fa-solid fa-trash text-secondary"></i></td>
        </tr>`
    };
    manager.calcBalance();
    document.querySelector(".alert").innerHTML = `Current Balance: <span class="fw-bold"> ${manager.balance} &#8362; </span>`
};

// add transaction
window.addNewAction = () => {
    let type = document.getElementById("type").value;
    let description = document.getElementById("description").value;
    let amount = document.getElementById("amount").value;

    if (amount == null) return;
    else if (amount == "") {
        alert("Amount is missing");
        return;
        }
        else {
        manager.addAction(new Action(type, description, amount));
        
        actionsToTable();
        
        document.getElementById("description").value = "";
        document.getElementById("amount").value = "";
        
        console.log(manager.actions);
    }
}

// update existing transaction amount
window.updateAmount = (actionId) => {
    let newAmount = prompt("Enter new amount: ")
    if (newAmount == null) return;
    else if (newAmount == "") {
        alert("Amount is missing");
        return;
        }
    else if (isNaN(newAmount)) {
        alert("Only numbers are allowed");
        return;
        }
    else {
        manager.updateAction(actionId, +newAmount);
        actionsToTable();
    }
}

// delete transaction from list
window.deleteAction = (actionId) => {
    if(confirm("Are you sure?")) {
        manager.deleteAction(actionId);
        actionsToTable();
    }
}

actionsToTable();