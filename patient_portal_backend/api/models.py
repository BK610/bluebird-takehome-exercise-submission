from django.db import models
import datetime

class Patient(models.Model):
    """
    A patient at the clinic.
    
    A patient can have multiple appointments.
    """
    SEX_CHOICES = [
        ("MALE", "Male"),
        ("FEMALE", "Female"),
        ("OTHER", "Other"),
    ]

    first_name = models.CharField("First name", max_length=255)
    last_name = models.CharField("Last name", max_length=255)
    sex = models.CharField("Sex", choices=SEX_CHOICES)
    date_of_birth = models.DateField("Date of birth")

    def __str__(self):
        return f"{self.first_name} {self.last_name}"

    def get_age(self):
        return datetime.datetime.now().year - self.date_of_birth.year

class Appointment(models.Model):
    """
    A scheduled appointment for a patient.

    An appointment must be associated with a patient.
    """

    PURPOSE_CHOICES = [
        ("WELL VISIT", "Well visit"),
        ("SICK VISIT", "Sick visit"),
    ]

    patient = models.ForeignKey(Patient, on_delete=models.CASCADE)
    appointment_time = models.DateTimeField("Appointment time")
    purpose = models.CharField("Purpose", choices=PURPOSE_CHOICES)
    created_at = models.DateTimeField("Created at", auto_now_add=True)
    updated_at = models.DateTimeField("Updated at", auto_now=True)

    def __str__(self):
        return f"{self.purpose} for {self.patient} at {self.appointment_time}"