from django.db import models
from django.contrib.auth.models import User

# Create your models here.

class Profile(models.Model):
  ROLE_CHOICES = (
    ('student', 'Student'),
    ("instructor", "Instructor"),
  )
  user = models.OneToOneField(User, on_delete=models.CASCADE)
  role = models.CharField(max_length=20, choices=ROLE_CHOICES)

  def __str__(self):
    return f"{self.user.username} - {self.role}"
  
class Course(models.Model):
  title = models.CharField(max_length=100)
  description = models.TextField(blank=True)
  instructor = models.ForeignKey(
    User,
    on_delete=models.CASCADE,
    related_name="courses",
    null=True,
    blank=True
  )

  def __str__(self):
    return self.title
  
class Chapter(models.Model):
  course = models.ForeignKey(Course, on_delete=models.CASCADE, related_name='chapters')
  title = models.CharField(max_length=100)
  content = models.JSONField(default=list)
  is_public = models.BooleanField(default=False)

  def __str__(self):
    return self.title
  
class Enrollment(models.Model):
  student = models.ForeignKey(User, on_delete=models.CASCADE, related_name='enrollments')
  course = models.ForeignKey(Course, on_delete=models.CASCADE, related_name='enrollments')
  enrolled_at = models.DateTimeField(auto_now_add=True)

  class Meta:
    unique_together = ('student', 'course')

  def __str__(self):
    return f"{self.student.username} enrolled in {self.course.title}"
