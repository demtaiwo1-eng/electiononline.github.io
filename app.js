const STATES = ["Abia","Adamawa","Akwa Ibom","Anambra","Bauchi","Bayelsa","Benue","Borno","Cross River","Delta","Ebonyi","Edo","Ekiti","Enugu","Gombe","Imo","Jigawa","Kaduna","Kano","Katsina","Kebbi","Kogi","Kwara","Lagos","Nasarawa","Niger","Ogun","Ondo","Osun","Oyo","Plateau","Rivers","Sokoto","Taraba","Yobe","Zamfara","Federal Capital Territory"];
const VIEWS = {
 overview:["National overview","A clearer view of the electoral process.","One national workspace. Every state. Evidence at every stage."],
 elections:["Election cycles","Plan and monitor election cycles.","A structured calendar for national, state and local election activity."],
 geography:["State & geography","Every jurisdiction, connected.","Navigate from national coverage down to state, LGA, ward and polling unit."],
 voters:["Voter information","Reliable information for every voter.","Public guidance and official links — no private voter register is stored here."],
 results:["Results & evidence","Evidence before conclusions.","Track source documents, review decisions and official publication references."],
 observers:["Observers & parties","A transparent view of participation.","Support lawful observer, party-agent and civic reporting workflows."],
 operations:["Field operations","Coordinate the work behind election day.","Readiness, staffing, training and operational reporting by jurisdiction."],
 incidents:["Incidents & petitions","A traceable path from report to resolution.","Record, classify, review and escalate reports with due process."],
 logistics:["Logistics","Make readiness measurable.","Track plans, dispatches, receipt confirmations and exceptions."],
 audit:["Audit & compliance","Trust is built into every record.","Independent review, source provenance, access history and change logs."]
};
const stateSelect=document.getElementById("stateSelect");
const stateChips=document.getElementById("stateChips");
const pageTitle=document.getElementById("pageTitle");
const pageSubtitle=document.getElementById("pageSubtitle");
const crumbTitle=document.getElementById("crumbTitle");
STATES.forEach(name=>{const option=document.createElement("option");option.value=name;option.textContent=name;stateSelect.appendChild(option)});
STATES.slice(0,12).forEach(name=>{const chip=document.createElement("span");chip.className="state-chip";chip.textContent=name;stateChips.appendChild(chip)});
function selectView(view){
 const content=VIEWS[view]||VIEWS.overview;
 pageTitle.textContent=content[1];pageSubtitle.textContent=content[2];crumbTitle.textContent=content[0];
 document.querySelectorAll(".nav-item").forEach(button=>button.classList.toggle("active",button.dataset.view===view));
 document.title=content[0]+" | National Elections";
 if(view!=="overview") document.querySelector(".notice strong").textContent="Workspace foundation — operational integrations are not connected";
}
document.querySelectorAll("[data-view]").forEach(button=>button.addEventListener("click",()=>{selectView(button.dataset.view);document.getElementById("sidebar").classList.remove("open")}));
stateSelect.addEventListener("change",()=>{const selected=stateSelect.value;document.querySelector(".eyebrow").innerHTML=selected==="Nigeria"?"FEDERAL REPUBLIC OF NIGERIA <span>•</span> NATIONAL VIEW":selected.toUpperCase()+" <span>•</span> STATE VIEW";document.querySelector(".coverage-core strong").textContent=selected==="Nigeria"?"37":"01";document.querySelector(".coverage-core small").textContent=selected==="Nigeria"?"STATE / FCT WORKSPACES":"SELECTED STATE WORKSPACE";document.querySelectorAll(".state-chip").forEach(chip=>chip.classList.toggle("selected",chip.textContent===selected));});
document.getElementById("refreshBtn").addEventListener("click",event=>{event.currentTarget.textContent="✓";setTimeout(()=>event.currentTarget.textContent="↻",900)});
document.getElementById("menuToggle").addEventListener("click",()=>document.getElementById("sidebar").classList.toggle("open"));