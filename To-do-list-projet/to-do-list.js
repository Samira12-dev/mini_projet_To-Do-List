const prompt=require("prompt-sync")()


function affiche(){
    console.log("-------To-DO-List------")
    console.log("1. Afficher les taches")
    console.log("2. Ajouter une tache")
    console.log("3. Reccharcher une tache")
    console.log("4. Modifier une tache")
    console.log("5. Supprimer une tache")
    console.log("6. Marquer une tache comme terminee")
    console.log("7. Afficher les taches terminee / en attante")
    console.log("0. Quitter")
}

// list initialized
let todolist={
  tasks:[]

}



//Ajouter
 function ajouttable(){ 
    const newId= todolist.tasks.length +1;
    const description= prompt("entre la description de nouvelle tache")
    if(!description){
         console.log("aucune tache ajoutee")
         return;
    }

    const newtache= {
        id:newId,
        description:description,
        isDone:false
    }
    todolist.tasks.push(newtache)
    // todolist.push(newtache)
        // console.log(`${todolist[3].description}.  "A faire"`)
        console.log("Id: " ,newId , "Tache :" , description, "Ajoutee avec succes")
 }
// ajouttable()


// Afficher 
/* first method 
function afichetable(){
console.log(" To-Do list des taches")
  for(let i=0 ;i<todolist.length;i++){
    const tache =todolist[i]
    const status=tache.isDone
    const description =tache.description
    if(status === true){
        console.log(`${tache.id}.  "✅ Terminé" ${description}`)
    }else{
          console.log(`${tache.id}.  "✅ ⏳ À faire" ${description}`)
    }
  }

}afichetable()
fin method  */
function afichetable(){
console.log(" To-Do list des taches")
if(todolist.tasks.length === 0){
    console.log("la liste est vide ajouter une tache")
    return
}
for(const tache of todolist.tasks){
 let status  
 if(tache.isDone === true){
    console.log(`${tache.id}.  " Terminé" ${tache.description}`)
}else{
    console.log(`${tache.id}.  " À faire" ${tache.description}`)
}
// console.log(tache.id , status , tache.description)
}


}


// recharcher
function recharcher(){
    const  titlesearch = prompt("Entrez le titre")
    const term =titlesearch.toLowerCase().trim()
    // if(!titlesearch || titlesearch.trim()=== ""){
    //     console.log("not found")
    //     return;
    // }
    const reslt=todolist.tasks.filter(tache =>{
        return tache.description.toLowerCase().includes(term)
    })
    console.log("------- Result filtre-------")
    if(reslt.length>0){
         console.log(`${reslt.length} tâche(s) trouvée(s):`);
         reslt.forEach(tache =>{
           const status = tache.isDone ? " Terminé" : " À faire";
       
         })
    }else{
                console.log(` Aucun résultat trouvé pour le mot-clé : "${term}".`);

    }
}


function modifier(){
    const idmodifier =prompt("entrez Id de la tache modifier ")
    const newdescription =prompt("Entrez nouvelle description")
    if(!idmodifier || !newdescription ||newdescription.trim()===""){
        console.log("Modification anulee :saisie incomplete")
        return
    }
    const Id =parseInt(idmodifier)
    const tachemodified =todolist.tasks.find(tache => tache.id === Id)

    if(tachemodified){
        console.log('aucun description', tachemodified.description)
        tachemodified.description =newdescription
        console.log(` Tâche ID ${Id} mise à jour avec succès!`)
       console.log("nouvelle description",tachemodified.description)
    }else{
         console.log("erreur : aucune tache trouve avec Id ",Id)
    }
}   

// pour supprimer par Id
function supprime(){
    const idsupp = prompt("entre id pour supprime ")
    const id =parseInt(idsupp)
    const tailsup =  todolist.tasks.length
    todolist.tasks = todolist.tasks.filter(tache => tache.id !==id)
    if(todolist.tasks.length < tailsup){
        console.log("Tache Id",id,"Supprimee avec succes !")
    }else{
        console.log("Aucune tache trouvee avec id ",id)
    }
   // const supp =todolist.tasks.delete(tache => tache.id)
}




let user
 let choix
do{
    affiche()
     user = prompt("Choisissez une option (1-5) ou tapez 0 pour quitter :")
     choix = parseInt(user)
    if(choix >=1 && choix <=7){
        switch(choix){
            case 1:
           afichetable()
                break;
            case 2:
             ajouttable()
                break
            case 3:
               recharcher()
              break;
              case 4:
                modifier()
                break;
                case 5:
                 supprime()
                 break;
                 default:
                    console.log("tester")

        }
    }else if(choix ===0){
        console.log(" Programme terminé. Au revoir !");
    }else{
        console.log("choix invalide")
    }

}while(choix !==0)
