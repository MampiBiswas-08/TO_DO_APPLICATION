from django.http import HttpRequest, HttpResponse, JsonResponse
from django.shortcuts import get_object_or_404, render
from .models import Todo
from django.db.models import QuerySet
from django.template.loader import render_to_string

# Function Based views
def todo_list(request: HttpRequest) -> HttpResponse:
    todos: QuerySet = Todo.objects.all()  # ORM
    return render(request, 'todoapp/add_todo.html', {'todos': todos })

def add_todo(request: HttpRequest):
    if request.method == 'POST':
        todo_title : str =  request.POST['todo_title']
        request.POST.get
        todo_description : str = request.POST['todo_description']
        
        if todo_title:
            if not Todo.objects.filter(title=todo_title).exists():
                Todo.objects.create(title=todo_title,description=todo_description)
                # Updated list after saving new stream
                todos: QuerySet = Todo.objects.all()
                # TypeError: object of type Queryset is not JSON serializable
                html_string = render_to_string("partial/todo_rows.html", {"todos": todos})
                return JsonResponse({"todos": html_string, "message": "todo added successfully"}, status=201)
            else:
                return JsonResponse({"message": "todo already exist"}, status = 400)
        else:
            return JsonResponse({
                "success": True,
                "message": "todo title should be provided"}, status = 400)  
    else:
        return render(request, 'todoapp/add_todo.html')
    
def edit_todo(request: HttpRequest, id: int):
    if request.method == 'POST':
        todo_title : str = request.POST.get('todo_title')
        todo_description : str = request.POST.get('todo_description')


    if not Todo.objects.filter(title=todo_title).exclude(id=id).exists():
        todo = Todo.objects.get(id=id)
        todo.title = todo_title
        todo.description = todo_description
        todo.save()
        todos: QuerySet = Todo.objects.all()
        html_string = render_to_string("partial/todo_rows.html", {"todos": todos})
        return JsonResponse({"todos": html_string, "message": "Todo updates successfully"}, status=201)
    

def delete_todo(request: HttpRequest, todo_id=None):
    todo = get_object_or_404(Todo, pk=todo_id)
    todo.delete()

    todos: QuerySet = Todo.objects.all()
    html_string = render_to_string("partial/todo_rows.html", {"todos": todos})
    return JsonResponse({
        "todos" : html_string,
        "message" : "Todo deleted successfully."
    })


