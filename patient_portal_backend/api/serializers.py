from .models import Patient, Appointment
from rest_framework import serializers

class AppointmentSerializer(serializers.ModelSerializer):
    class Meta:
        model = Appointment
        fields = '__all__'

class PatientSerializer(serializers.ModelSerializer):
    age = serializers.IntegerField(source="get_age", read_only=True)
    appointments = AppointmentSerializer(source="appointment_set", many=True, read_only=True)
    
    class Meta:
        model = Patient
        fields = [
            'id',
            'first_name',
            'last_name',
            'sex',
            'date_of_birth',
            'age',
            'appointments'
        ]
    