namespace ShiftSwap.Services
{
    public class Employee
    {
        public int Id { get; set; }
        public string First_name { get; set; } = string.Empty;
        public string Last_name { get; set; } = string.Empty;
        public string Middle_name { get; set; } = string.Empty;
        public string Email { get; set; } = string.Empty;
        public string System_role { get; set; } = string.Empty;
        public string Position { get; set; } = string.Empty;
        public string Password { get; set; } = string.Empty;
        public string Competencies { get; set; } = string.Empty;
        public int Week_hour { get; set; } = 24;

    }
}
