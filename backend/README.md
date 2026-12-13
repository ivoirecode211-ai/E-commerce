# Backend IVOIRE CODE

## Prérequis
Python 3.11+, PostgreSQL 15+.

## Installation Windows (PowerShell)
```powershell
cd backend
py -m venv venv
.\venv\Scripts\Activate.ps1
pip install -r requirements.txt
copy .env.example .env
```
Dans PostgreSQL, créez une base nommée `ivoire_code`. Modifiez `backend/.env` selon votre configuration.

```powershell
python manage.py makemigrations catalog
python manage.py migrate
python manage.py setup_demo
python manage.py runserver 8000
```
API : http://127.0.0.1:8000/api/products/  
Admin Django : http://127.0.0.1:8000/django-admin/

Compte de démonstration : `admin@ivoirecode.ci` / `IvoireCode2026!`.
Changez ce mot de passe avant toute mise en production.
