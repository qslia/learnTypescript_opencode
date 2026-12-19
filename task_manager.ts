/**
 * A generic Task Manager demonstrating 
 * Generics, Constraints, and Type Safety.
 */

/**
 * Represents the status of a task.
 */
type TaskStatus = 'Pending' | 'InProgress' | 'Completed' | 'Failed';

/**
 * A generic Task structure.
 * @template T - The type of data the task handles.
 */
interface Task<T> {
    id: string;
    title: string;
    data: T;
    status: TaskStatus;
}

/**
 * A class to manage a collection of tasks of a specific type.
 */
class TaskManager<T> {
    private tasks: Task<T>[] = [];

    /**
     * Adds a new task to the manager.
     */
    addTask(id: string, title: string, data: T): void {
        const newTask: Task<T> = {
            id,
            title,
            data,
            status: 'Pending',
        };
        this.tasks.push(newTask);
        console.log(`Task added: ${title} (ID: ${id})`);
    }

    /**
     * Completes a task by its ID.
     */
    completeTask(id: string): void {
        const task = this.tasks.find((t) => t.id === id);
        if (task) {
            task.status = 'Completed';
            console.log(`Task ${id} marked as Completed.`);
        } else {
            console.log(`Task ${id} not found.`);
        }
    }

    /**
     * Displays all tasks.
     */
    listTasks(): void {
        console.log("Current Tasks:");
        this.tasks.forEach((t) => {
            console.log(`- [${t.status}] ${t.title} (Data: ${JSON.stringify(t.data)})`);
        });
    }
}

// --- Example Usage with different types ---

// Example 1: Managing String-based tasks
const stringTasks = new TaskManager<string>();
stringTasks.addTask("1", "Write code", "Write the main loop");
stringTasks.addTask("2", "Write docs", "Write the documentation");
stringTasks.completeTask("1");
stringTasks.listTasks();

console.log("---");

// Example 2: Managing Complex Object-based tasks
interface JobData {
    priority: number;
    deadline: Date;
}

const complexTasks = new TaskManager<JobData>();
complexTasks.addTask("A1", "Data Migration", { priority: 10, deadline: new Date() });
complexTasks.completeTask("A1");
complexTasks.listTasks();
