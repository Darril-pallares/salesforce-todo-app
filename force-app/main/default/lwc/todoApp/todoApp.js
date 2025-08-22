import { LightningElement, track } from 'lwc';
import getTasks from '@salesforce/apex/TodoController.getTasks';
import addNewTask from '@salesforce/apex/TodoController.addNewTask';

export default class TodoApp extends LightningElement {
    @track tasks = [];
    newTask = '';

    connectedCallback() {
        this.loadTasks();
    }

    // Cargar lista de tareas
    loadTasks() {
        getTasks()
            .then(result => {
                this.tasks = result;
            })
            .catch(error => {
                console.error('Error al cargar tareas:', error);
            });
    }

    // Capturar lo que escribe el usuario
    handleInputChange(event) {
        this.newTask = event.target.value;
    }

    // Agregar nueva tarea
    handleAddTask() {
        if (this.newTask) {
            addNewTask({ subject: this.newTask })
                .then(() => {
                    this.newTask = '';   // limpiar input
                    this.loadTasks();    // recargar lista
                })
                .catch(error => {
                    console.error('Error al agregar tarea:', error);
                });
        }
    }
}

