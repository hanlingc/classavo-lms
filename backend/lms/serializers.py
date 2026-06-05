from rest_framework import serializers
from .models import Course, Chapter, Enrollment

class ChapterSerializer(serializers.ModelSerializer):
    class Meta:
        model = Chapter
        fields = "__all__"


class CourseSerializer(serializers.ModelSerializer):
    chapters = ChapterSerializer(many=True, read_only=True)
    is_enrolled = serializers.SerializerMethodField()

    class Meta:
        model = Course
        fields = ["id", "title", "description", "instructor", "chapters", "is_enrolled"]

    def get_is_enrolled(self, obj):
        request = self.context.get("request")

        student = None
        from django.contrib.auth.models import User
        student = User.objects.filter(username="demo_student").first()

        if not student:
            return False

        return Enrollment.objects.filter(student=student, course=obj).exists()