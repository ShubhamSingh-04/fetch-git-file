from django.urls import path
from . import fetchFile

urlpatterns = [
    path("getfile/<path:permalink>/", fetchFile.index, name="index"),
]
