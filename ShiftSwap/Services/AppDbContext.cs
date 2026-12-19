using Microsoft.EntityFrameworkCore;
namespace ShiftSwap.Services
{
    public class AppDbContext : DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options) : base(options)
        {

        }

        public DbSet<Employee> Employees { get; set; }
        public DbSet<Shift> Shifts { get; set; }
        public DbSet<EmployeeAvailableDay> EmployeeAvailableDays { get; set; }
        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            modelBuilder.Entity<EmployeeAvailableDay>().HasKey(e => new { e.employee_id, e.weekday });
        }
    }
}
