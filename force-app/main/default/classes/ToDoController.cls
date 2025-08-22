public with sharing class TodoController {

    @AuraEnabled(cacheable=true)
    public static List<Task> getTasks() {
        return [
            SELECT Id, Subject 
            FROM Task 
            ORDER BY CreatedDate DESC 
            LIMIT 20
        ];
    }

    @AuraEnabled
    public static void addNewTask(String subject) {
        Task t = new Task(
            Subject = subject,
            Status = 'Not Started'
        );
        insert t;
    }
}

