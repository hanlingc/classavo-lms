from rest_framework import viewsets, permissions, status
from rest_framework.decorators import action
from rest_framework.response import Response
from .models import Course, Chapter, Enrollment
from django.contrib.auth.models import User
from .serializers import CourseSerializer, ChapterSerializer


class CourseViewSet(viewsets.ModelViewSet):
    serializer_class = CourseSerializer
    permission_classes = [permissions.AllowAny]

    def get_queryset(self):
        return Course.objects.all()

    def perform_create(self, serializer):
        serializer.save()
    
    @action(detail=True, methods=["post"])
    def join(self, request, pk=None):
      course = self.get_object()

      student, created = User.objects.get_or_create(
          username="demo_student",
          defaults={"email": "demo@student.com"}
      )

      if Enrollment.objects.filter(student=student, course=course).exists():
          return Response(
              {"detail": "Already enrolled"},
              status=status.HTTP_400_BAD_REQUEST
          )

      Enrollment.objects.create(student=student, course=course)

      return Response(
          {"detail": "Enrolled successfully"},
          status=status.HTTP_200_OK
      )

class ChapterViewSet(viewsets.ModelViewSet):
    serializer_class = ChapterSerializer
    permission_classes = [permissions.AllowAny]

    def get_queryset(self):
        return Chapter.objects.all()