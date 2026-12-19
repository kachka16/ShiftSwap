namespace ShiftSwap.Services
{
    public class Shift
    {
        public int Id { get; set; }
        public int Employee_id { get; set; }
        public string Shift_data { get; set; } = string.Empty;
        public string Start_time { get; set; } = string.Empty;
        public string End_time { get; set; } = string.Empty;
        public string Status { get; set; } = "confirmed";
        public int Is_replacement { get; set; } = 0;
    }
}
