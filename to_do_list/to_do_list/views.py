from django.http import HttpRequest
from django.shortcuts import render
from app_temp_todo.models import Todo


# In Django there are two types of views. Function based view and class based view
# Function based view
def home (request: HttpRequest):
    todos = Todo.objects.all().order_by('-created_at')
    return render(request, "todoapp/home.html", {
        "todos": todos,
        "todo_count": todos.count(),
    })
    
    
    
