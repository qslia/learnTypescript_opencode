/**
 * This script handles the logic for the FocusTask web application.
 * Since you are learning TypeScript, I've used interfaces, type casting, 
 * and a class-based approach to manage the tasks.
 */

interface Task {
    id: number;
    text: string;
    completed: boolean;
}

class TaskManager {
    private tasks: Task[] = [];

    constructor() {
        // Load tasks from local storage on initialization
        const saved = localStorage.getItem('focusTasks');
        if (saved) {
            try {
                this.tasks = JSON.parse(saved);
            } catch (e) {
                console.error("Failed to parse saved tasks", e);
            }
        }
    }

    private saveToLocalStorage(): void {
        localStorage.setItem('focusTasks', JSON.stringify(this.tasks));
    }

    public addTask(text: string): void {
        const newTask: Task = {
            id: Date.now(),
            text,
            completed: false
        };
        this.tasks.push(newTask);
        this.updateUI();
        this.saveToLocalStorage();
    }

    public removeTask(id: number): void {
        this.tasks = this.tasks.filter(t => t.id !== id);
        this.updateUI();
        this.saveToLocalStorage();
    }

    private updateUI(): void {
        const taskList = document.getElementById('taskList') as HTMLUListElement;
        const taskCount = document.getElementById('taskCount') as HTMLElement;
        
        if (!taskList || !taskCount) return;

        taskList.innerHTML = '';
        
        this.tasks.forEach(task => {
            const li = document.createElement('li');
            li.innerHTML = `
                <span>${task.text}</span>
                <button class="delete-btn" data-id="${task.id}">✕</button>
            `;
            
            // Add click listener to the delete button
            const btn = li.querySelector('.delete-btn') as HTMLButtonElement;
            btn?.addEventListener('click', () => {
                this.removeTask(task.id);
            });

            taskList.appendChild(li);
        });

        const remaining = this.tasks.filter(t => !t.completed).length;
        taskCount.innerText = `${remaining} task${remaining !== 1 ? 's' : ''} remaining`;
    }

    public init(): void {
        const input = document.getElementById('taskInput') as HTMLInputElement;
        const btn = document.getElementById('addTaskBtn') as HTMLButtonElement;

        if (!input || !btn) return;

        btn.addEventListener('click', () => {
            this.addTask(input.value.trim());
            input.value = '';
        });

        input.addEventListener('keypress', (e: KeyboardEvent) => {
            if (e.key === 'Enter') {
                this.addTask(input.value.trim());
                input.value = '';
            }
        });

        this.updateUI();
    }
}

// Initialize the app
const app = new TaskManager();
app.init();
