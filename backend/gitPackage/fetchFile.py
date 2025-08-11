from django.http import HttpResponse, JsonResponse
import base64
import re
import requests
import os
# import env 

def index(request, permalink):
    github_token = os.getenv("GITHUB_TOKEN") 
    
    

    pattern = r"github.com/([^/]+)/([^/]+)/blob/([^/]+)/(.*)"
    match = re.search(pattern, permalink)
    if not match:
        return JsonResponse({'error': 'Invalid GitHub permalink format'}, status=400)

    owner, repo, ref, path = match.groups()
    api_url = f"https://api.github.com/repos/{owner}/{repo}/contents/{path}?ref={ref}"
    
    headers = {
        "Accept": "application/vnd.github+json",
        "User-Agent": "MyDjangoApp"
    }
    if github_token:
        headers["Authorization"] = f"token {github_token}"

    try:
        response = requests.get(api_url, headers=headers)
        response.raise_for_status()
        data = response.json()
        content = data['content']
        encoding = data.get('encoding')

        if encoding == 'base64':
            content = base64.b64decode(content).decode('utf-8')

        return HttpResponse(content, content_type="text/plain")
    except requests.RequestException as e:
        return JsonResponse({'error': str(e)}, status=500)
