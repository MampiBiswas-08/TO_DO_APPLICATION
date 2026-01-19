from django.urls import path
from . import views


urlpatterns = [
    path ('todo/',views.todo_list, name='todo_list'),
    path('add/',views.add_todo, name='add_todo'),
    path('edit/<int:id>/',views.edit_todo, name='edit'),
    path('delete/<int:todo_id>/',views.delete_todo, name='delete_todo')
]



