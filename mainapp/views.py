from django.shortcuts import render
from django.http import HttpResponse

# 1. Басты бет
def home(request):
    return render(request, 'mainapp/index.html')

# 2. Өзім туралы
def about(request):
    return render(request, 'mainapp/about.html')

# 3. Динамикалық жобалар беті
def project_detail(request, project_id):
    return render(request, 'mainapp/project.html', {'id': project_id})

def contact(request):
    return render(request, 'mainapp/contact.html')  

# 4. Техникалық ақпарат (HttpResponse қолдану)
def info(request):
    ip = request.META.get('REMOTE_ADDR')
    user_agent = request.META.get('HTTP_USER_AGENT')
    content = f"""
        <h1>Техникалық ақпарат</h1>
        <p><b>IP-мекенжай:</b> {ip}</p>
        <p><b>Браузер және ОЖ:</b> {user_agent}</p>
    """
    return HttpResponse(content)