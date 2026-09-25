import io
import datetime
from reportlab.lib.pagesizes import letter
from reportlab.lib import colors
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, PageBreak, HRFlowable
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib.units import inch

class ReportGenerator:
    @staticmethod
    def generate_pdf_report(summary_data: dict, hotspots: list, top_actions: list) -> bytes:
        """
        Generates a professional corporate PDF Sustainability Report using ReportLab.
        """
        buffer = io.BytesIO()
        doc = SimpleDocTemplate(
            buffer,
            pagesize=letter,
            rightMargin=36,
            leftMargin=36,
            topMargin=36,
            bottomMargin=36
        )

        styles = getSampleStyleSheet()
        
        # Custom Paragraph Styles
        title_style = ParagraphStyle(
            'ReportTitle',
            parent=styles['Heading1'],
            fontName='Helvetica-Bold',
            fontSize=24,
            leading=28,
            textColor=colors.HexColor('#0f172a'),
            spaceAfter=6
        )
        
        subtitle_style = ParagraphStyle(
            'ReportSubtitle',
            parent=styles['Normal'],
            fontName='Helvetica',
            fontSize=11,
            leading=14,
            textColor=colors.HexColor('#059669'),
            spaceAfter=15
        )

        h2_style = ParagraphStyle(
            'Heading2Custom',
            parent=styles['Heading2'],
            fontName='Helvetica-Bold',
            fontSize=14,
            leading=18,
            textColor=colors.HexColor('#0f172a'),
            spaceBefore=12,
            spaceAfter=8
        )

        body_style = ParagraphStyle(
            'BodyCustom',
            parent=styles['Normal'],
            fontName='Helvetica',
            fontSize=10,
            leading=14,
            textColor=colors.HexColor('#334155')
        )

        story = []

        # 1. Header & Title Block
        story.append(Paragraph("CarbonWise Industrial Intelligence Report", title_style))
        story.append(Paragraph(f"Corporate Decarbonization & Scope 1, 2, 3 Emissions Analysis | Generated: {datetime.date.today()}", subtitle_style))
        story.append(HRFlowable(width="100%", thickness=1.5, color=colors.HexColor('#10b981'), spaceAfter=15))

        # 2. Executive Summary Metrics
        total_co2 = summary_data.get("total_co2e_tons", 0.0)
        intensity = summary_data.get("carbon_intensity_per_unit", 0.0)
        facility = summary_data.get("facility_name", "Plant Alpha - Main Factory")

        summary_table_data = [
            [
                Paragraph("<b>Facility Location</b>", body_style),
                Paragraph("<b>Total CO₂e Emissions</b>", body_style),
                Paragraph("<b>Carbon Intensity</b>", body_style)
            ],
            [
                Paragraph(facility, body_style),
                Paragraph(f"<b>{total_co2:,.2f} tCO₂e</b>", body_style),
                Paragraph(f"<b>{intensity:,.4f} kg CO₂e / unit</b>", body_style)
            ]
        ]
        t_summary = Table(summary_table_data, colWidths=[2.3*inch, 2.5*inch, 2.5*inch])
        t_summary.setStyle(TableStyle([
            ('BACKGROUND', (0, 0), (-1, 0), colors.HexColor('#f1f5f9')),
            ('TEXTCOLOR', (0, 0), (-1, -1), colors.HexColor('#0f172a')),
            ('ALIGN', (0, 0), (-1, -1), 'LEFT'),
            ('FONTNAME', (0, 0), (-1, 0), 'Helvetica-Bold'),
            ('BOTTOMPADDING', (0, 0), (-1, -1), 8),
            ('TOPPADDING', (0, 0), (-1, -1), 8),
            ('GRID', (0, 0), (-1, -1), 0.5, colors.HexColor('#cbd5e1')),
        ]))
        story.append(t_summary)
        story.append(Spacer(1, 15))

        # 3. GHG Protocol Scope Breakdown Table
        story.append(Paragraph("1. GHG Protocol Scope Breakdown", h2_style))
        scope_bd = summary_data.get("scope_breakdown", {})
        
        scope_table_data = [
            ["Scope Classification", "Emission Source Type", "CO₂e Emissions (tCO₂e)", "% Contribution"],
            ["Scope 1 (Direct)", "Stationary Combustion, Fuel & Natural Gas", f"{scope_bd.get('scope_1_tons', 0):,.2f}", f"{scope_bd.get('scope_1_pct', 0):.1f}%"],
            ["Scope 2 (Indirect)", "Purchased Grid Electricity", f"{scope_bd.get('scope_2_tons', 0):,.2f}", f"{scope_bd.get('scope_2_pct', 0):.1f}%"],
            ["Scope 3 (Supply Chain)", "Logistics Freight & Solid Waste", f"{scope_bd.get('scope_3_tons', 0):,.2f}", f"{scope_bd.get('scope_3_pct', 0):.1f}%"],
            ["Total Enterprise Footprint", "All Operations Combined", f"{total_co2:,.2f}", "100.0%"]
        ]

        t_scope = Table(scope_table_data, colWidths=[1.8*inch, 2.7*inch, 1.6*inch, 1.2*inch])
        t_scope.setStyle(TableStyle([
            ('BACKGROUND', (0, 0), (-1, 0), colors.HexColor('#0f172a')),
            ('TEXTCOLOR', (0, 0), (-1, 0), colors.white),
            ('ALIGN', (0, 0), (-1, -1), 'LEFT'),
            ('ALIGN', (2, 1), (-1, -1), 'RIGHT'),
            ('FONTNAME', (0, 0), (-1, 0), 'Helvetica-Bold'),
            ('BOTTOMPADDING', (0, 0), (-1, -1), 6),
            ('TOPPADDING', (0, 0), (-1, -1), 6),
            ('GRID', (0, 0), (-1, -1), 0.5, colors.HexColor('#e2e8f0')),
            ('BACKGROUND', (0, -1), (-1, -1), colors.HexColor('#ecfdf5')),
            ('FONTNAME', (0, -1), (-1, -1), 'Helvetica-Bold'),
        ]))
        story.append(t_scope)
        story.append(Spacer(1, 15))

        # 4. Carbon Hotspots Analysis
        story.append(Paragraph("2. Top Emission Hotspots (Pareto Analysis)", h2_style))
        hotspot_headers = ["Rank", "Emission Source", "Scope", "Emissions (tCO₂e)", "% Share", "Impact Level"]
        hotspot_table = [hotspot_headers]
        for hs in hotspots[:5]:
            hotspot_table.append([
                str(hs.get("rank", 1)),
                hs.get("source_name", "Source"),
                hs.get("scope", "Scope 1"),
                f"{hs.get('co2e_tons', 0):,.2f}",
                f"{hs.get('percentage_contribution', 0):.1f}%",
                hs.get("impact_level", "High")
            ])
        t_hs = Table(hotspot_table, colWidths=[0.6*inch, 2.7*inch, 1.1*inch, 1.4*inch, 0.8*inch, 0.7*inch])
        t_hs.setStyle(TableStyle([
            ('BACKGROUND', (0, 0), (-1, 0), colors.HexColor('#334155')),
            ('TEXTCOLOR', (0, 0), (-1, 0), colors.white),
            ('ALIGN', (0, 0), (-1, -1), 'LEFT'),
            ('ALIGN', (3, 1), (4, -1), 'RIGHT'),
            ('GRID', (0, 0), (-1, -1), 0.5, colors.HexColor('#cbd5e1')),
            ('BOTTOMPADDING', (0, 0), (-1, -1), 5),
            ('TOPPADDING', (0, 0), (-1, -1), 5),
        ]))
        story.append(t_hs)
        story.append(Spacer(1, 15))

        # 5. Recommended Sustainability Action Roadmap
        story.append(Paragraph("3. Recommended Decarbonization Roadmap", h2_style))
        action_headers = ["Action Project", "CAPEX ($)", "CO₂ Reduction (t/yr)", "Annual Savings ($)", "Payback"]
        action_table = [action_headers]
        for act in top_actions[:5]:
            action_table.append([
                act.get("name", "Action"),
                f"${act.get('cost', 0):,.0f}",
                f"{act.get('co2_reduction_tons', 0):,.1f} t",
                f"${act.get('annual_savings_usd', 0):,.0f}",
                f"{act.get('payback_period_years', 0):.1f} yrs"
            ])
        t_act = Table(action_table, colWidths=[2.8*inch, 1.1*inch, 1.2*inch, 1.2*inch, 1.0*inch])
        t_act.setStyle(TableStyle([
            ('BACKGROUND', (0, 0), (-1, 0), colors.HexColor('#047857')),
            ('TEXTCOLOR', (0, 0), (-1, 0), colors.white),
            ('ALIGN', (0, 0), (-1, -1), 'LEFT'),
            ('ALIGN', (1, 1), (-1, -1), 'RIGHT'),
            ('GRID', (0, 0), (-1, -1), 0.5, colors.HexColor('#a7f3d0')),
            ('BOTTOMPADDING', (0, 0), (-1, -1), 5),
            ('TOPPADDING', (0, 0), (-1, -1), 5),
        ]))
        story.append(t_act)
        story.append(Spacer(1, 20))

        # Sign-off Footer
        story.append(Paragraph("Verified by CarbonWise Industrial Decarbonization Intelligence Platform.", ParagraphStyle('FooterStyle', parent=body_style, fontSize=8, textColor=colors.HexColor('#64748b'), alignment=1)))

        doc.build(story)
        pdf_bytes = buffer.getvalue()
        buffer.close()
        return pdf_bytes
