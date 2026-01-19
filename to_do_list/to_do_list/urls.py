
from django.contrib import admin
from django.urls import path, include
from . import views

urlpatterns = [
    # path('admin/', admin.site.urls),
     path('', views.home, name= 'home'),
     path('todo/',include('app_temp_todo.urls'))
]
