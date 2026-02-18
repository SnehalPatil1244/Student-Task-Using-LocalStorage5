const cl = console.log;

const StdForm = document.getElementById('StdForm')
const stdContainer = document.getElementById('stdContainer')
const fnamecontrol = document.getElementById('fname')
const lnamecontrol = document.getElementById('lname')
const emailcontrol = document.getElementById('email')
const contactcontrol = document.getElementById('contact')
const addstdbtn = document.getElementById('addstdbtn')
const updatestdbtn = document.getElementById('updatestdbtn')

function snackbar(msg,icon){
    Swal.fire({
        title : msg,
        icon : icon,
        timer : 3000
    })
}

let stdarr;
if(localStorage.getItem('stdarr')){
    stdarr = JSON.parse(localStorage.getItem('stdarr'))
}else{
    stdarr = []
}

//carate unid
const uuid = () => {
  return String('xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx').replace(
    /[xy]/g,
    character => {
      const random = (Math.random() * 16) | 0
      const value = character === 'x' ? random : (random & 0x3) | 0x8
      return value.toString(16)
    }
  )
}

//read

function createLists(arr){
    result = '';
    arr.forEach((ele,i)=>{
        result += ` <tr id="${ele.stdId}">
                                        <td>${i + 1}</td>
                                        <td>${ele.fname} ${ele.lname}</td>
                                        <td>${ele.email}</td>
                                        <td>${ele.contact}</td>
                                        <td class="text-center">
                                     <i onclick= OnEdit(this)
                                     class="fa-solid fa-pen-to-square fa-2x text-success" role="button"></i>
                                        </td>
                                        <td class="text-center">
                                    <i  onclick=OnRemove(this)
                                     class="fa-solid fa-trash fa-2x text-danger" role="button"></i>
                                        </td>
                                    </tr>`
    })

    let stdContainer = document.getElementById('stdContainer')
    stdContainer.innerHTML = result;
}
createLists(stdarr);

//add
function onstdsubmit(eve){
    eve.preventDefault()
    let std_obj = {
        fname : fnamecontrol.value,
        lname : lnamecontrol.value,
        email : emailcontrol.value,
        contact : contactcontrol.value,
        stdId : uuid()
    }
     StdForm.reset()
    stdarr.unshift(std_obj)
    localStorage.setItem('stdarr',JSON.stringify(stdarr))

    let tr = document.createElement('tr')
    tr.id = std_obj.stdId
    tr.innerHTML =                     `<td>${stdarr.length}</td>
                                        <td>${std_obj.fname} ${std_obj.lname}</td>
                                        <td>${std_obj.email}</td>
                                        <td>${std_obj.contact}</td>
                                        <td class="text-center">
                                     <i onclick= OnEdit(this)
                                     class="fa-solid fa-pen-to-square fa-2x text-success" role="button"></i>
                                        </td>
                                        <td class="text-center">
                                    <i onclick=OnRemove(this)
                                    class="fa-solid fa-trash fa-2x text-danger" role="button"></i>
                                        </td>`
                                        stdContainer.append(tr)
                                        snackbar(`New student ${std_obj.fname} ${std_obj.lname} is Added Successfully!!!`)
}

function OnRemove(ele){
    let REMOVE_ID = ele.closest('tr').id
    let getconfirm = confirm(`Are You Sure You Want Remove This id With ${REMOVE_ID}`)
    if(getconfirm){
        let getindex = stdarr.findIndex((t)=>{
            return t.stdId === REMOVE_ID
        })
        stdarr.splice(getindex,1)
        localStorage.setItem('stdarr',JSON.stringify(stdarr))
        ele.closest('tr').remove()

        let ALLTDS = [...document.querySelectorAll('#stdContainer tr td:first-child')]
        ALLTDS.forEach((td,i)=>{
            td.innerHTML = i + 1
        })

        snackbar(`the student is ${REMOVE_ID} is Remove Successfully!!!`, 'success')
    }

}
let EDIT_ID;
function OnEdit(ele){
    EDIT_ID = ele.closest('tr').id
    localStorage.setItem('EDIT_ID',EDIT_ID)
    let EDIT_OBJ = stdarr.find((t)=>{
        return t.stdId === EDIT_ID
    })
    fnamecontrol.value = EDIT_OBJ.fname
    lnamecontrol.value = EDIT_OBJ.lname
    emailcontrol.value = EDIT_OBJ.email
    contactcontrol.value = EDIT_OBJ.contact

    addstdbtn.classList.add('d-none')
    updatestdbtn.classList.remove('d-none')

}

function onupdatestd(eve){
    let UPDATED_ID = localStorage.getItem('EDIT_ID')
    localStorage.removeItem('EDIT_ID')

    let UPDATED_OBJ = {
        fname : fnamecontrol.value,
        lname : lnamecontrol.value,
        email : emailcontrol.value,
        contact : contactcontrol.value,
        stdId : UPDATED_ID
    }
    let getindex = stdarr.findIndex((t)=>{
        return t.stdId === EDIT_ID
    })
    stdarr[getindex] = UPDATED_OBJ;

    let tr = [...document.getElementById(EDIT_ID).children]
    tr[1].innerText = `${UPDATED_OBJ.fname} ${UPDATED_OBJ.lname}`
    tr[2].innerText = `${UPDATED_OBJ.email}`
    tr[3].innerText = `${UPDATED_OBJ.contact}`

    addstdbtn.classList.remove('d-none')
    updatestdbtn.classList.add('d-none')

    localStorage.setItem('stdarr',JSON.stringify(stdarr))
    snackbar(`the Student is ${UPDATED_OBJ.fname} ${UPDATED_OBJ.lname} is Updated Successfully!!!`)


}

StdForm.addEventListener('submit',onstdsubmit)
updatestdbtn.addEventListener('click',onupdatestd)