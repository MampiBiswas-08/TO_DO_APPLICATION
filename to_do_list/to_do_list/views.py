from django.http import HttpRequest
from django.shortcuts import render


# In Django there are two types of views. Function based view and class based view
# Function based view
def home (request: HttpRequest):
    if request.method == 'GET':
        msg: str = 'WELCOME TO TODO'
        return render(request,"base.html", {'message': msg })
    
    
    
